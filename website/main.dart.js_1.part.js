((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Gl:function Gl(){},UE:function UE(d){this.$ti=d},aZv:function aZv(d){this.a=d},aZw:function aZw(d,e){this.a=d
this.b=e},
cd3(d){var x
B.bTE()
if(d.length===0)return
x=A.bN(new B.bUl(d))
self.window.addEventListener("beforeunload",x)
$.c0A=new B.bUk(x)},
bTE(){var x=$.c0A
if(x!=null)x.$0()
$.c0A=null},
bUl:function bUl(d){this.a=d},
bUk:function bUk(d){this.a=d},
ax7(d){var x,w,v=new B.ax8(),u=J.M(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.aA(u.h(d,"appele_id"))
A.aA(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.ax6(t,x,w)},
bZZ(d){var x,w,v,u=J.M(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.k6(t,y.N,y.z):C.aQ
if(u.h(d,"cree_le")!=null)A.ck(J.m(u.h(d,"cree_le")))
return new B.Jg(s,x,w,v)},
cli(d){var x,w,v,u,t,s,r=J.M(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a6J
x=A.a([],y.t)
for(r=J.ac(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.k6(s,u,t))}return new B.a5V(x)},
cdW(d){var x=J.M(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.py(v)
if(!x.m(v,"offer")&&!x.m(v,"answer"))return null
return new A.aog(w,v)},
cAH(d){var x,w,v=J.M(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.aol(u,A.jA(w)?w:null,v)},
ax6:function ax6(d,e,f){this.a=d
this.c=e
this.w=f},
ax8:function ax8(){},
Jg:function Jg(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5V:function a5V(d){this.a=d},
auC(d){return B.cBD(d)},
cBD(d){var x=0,w=A.k(y.y),v
var $async$auC=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$auC,w)},
c5c(d,e,f,g,h,i,j,k,l,m){return new B.w6(f,m,h,l,i,d,j,k,e,g,null)},
ca9(d,e,f,g,h,i,j,k,l,m,n){return new B.aid(e,g,f,d,n,k,j,i,h,l,m,null)},
cbY(d,e){var x=null
return new A.O(C.mM,A.d(d.toUpperCase(),x,2,C.Y,x,x,A.K(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.A,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
w6:function w6(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Y2:function Y2(d,e){var _=this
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
bb3:function bb3(d){this.a=d},
bb2:function bb2(){},
baS:function baS(d){this.a=d},
baT:function baT(d){this.a=d},
baR:function baR(d){this.a=d},
baU:function baU(d){this.a=d},
baV:function baV(){},
baW:function baW(d){this.a=d},
baQ:function baQ(d,e){this.a=d
this.b=e},
baX:function baX(){},
baY:function baY(d){this.a=d},
bau:function bau(d){this.a=d},
bax:function bax(d){this.a=d},
bay:function bay(d){this.a=d},
baz:function baz(d){this.a=d},
baw:function baw(d){this.a=d},
baA:function baA(d){this.a=d},
baB:function baB(d){this.a=d},
baC:function baC(d){this.a=d},
bav:function bav(d,e){this.a=d
this.b=e},
baD:function baD(){},
baE:function baE(d){this.a=d},
bb_:function bb_(d){this.a=d},
bb0:function bb0(d){this.a=d},
bat:function bat(d){this.a=d},
baO:function baO(d){this.a=d},
baP:function baP(d){this.a=d},
baL:function baL(d,e){this.a=d
this.b=e},
baM:function baM(d){this.a=d},
baN:function baN(d){this.a=d},
baZ:function baZ(){},
bap:function bap(d,e){this.a=d
this.b=e},
bam:function bam(d,e){this.a=d
this.b=e},
ban:function ban(d){this.a=d},
bao:function bao(d,e){this.a=d
this.b=e},
bas:function bas(d){this.a=d},
bal:function bal(d){this.a=d},
baj:function baj(d){this.a=d},
bak:function bak(d,e){this.a=d
this.b=e},
baq:function baq(){},
bar:function bar(){},
baG:function baG(d){this.a=d},
baH:function baH(d){this.a=d},
baI:function baI(d){this.a=d},
baJ:function baJ(d){this.a=d},
baF:function baF(d){this.a=d},
baK:function baK(d){this.a=d},
bb1:function bb1(d){this.a=d},
aid:function aid(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
X2:function X2(d,e){this.c=d
this.a=e},
yr:function yr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
LB:function LB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
an_:function an_(d,e){var _=this
_.d=$
_.e5$=d
_.bd$=e
_.c=_.a=null},
bHM:function bHM(d,e){this.a=d
this.b=e},
a2L:function a2L(){},
cEF(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ac(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.bl(j,"video/"))m=C.c.c_(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bS(k.h(0,"bytesSent"))
n=l==null?d:C.e.B(l)
l=A.bS(k.h(0,"packetsSent"))
o=l==null?d:C.e.B(l)
u=A.bS(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bS(k.h(0,"frameWidth"))
v=l==null?d:C.e.B(l)
l=A.bS(k.h(0,"frameHeight"))
w=l==null?d:C.e.B(l)}else if(l==="remote-inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bS(k.h(0,a2))
p=l==null?d:C.e.B(l)
r=A.bS(k.h(0,"jitter"))
if(r==null)r=d
i=A.bS(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bS(k.h(0,a2))
q=l==null?d:C.e.B(l)
s=A.bS(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.q(k.h(0,"state"),"succeeded")){i=A.bS(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bS(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.B(l)
l=A.bS(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.B(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.T(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cdd(d){var x=new B.bUO(),w=J.M(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aG(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bUO:function bUO(){},
aYk:function aYk(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aYm:function aYm(d){this.a=d},
aYn:function aYn(d){this.a=d},
aYo:function aYo(d){this.a=d},
aYl:function aYl(d){this.a=d},
a5A:function a5A(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aAp:function aAp(d){this.a=d},
aAq:function aAq(d){this.a=d},
cds(d){var x=y.U,w=A.E(new A.af(A.a(d.split(" "),y.s),new B.bVs(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.o(C.b.gS(w),0).toUpperCase()
return(J.o(C.b.gS(w),0)+J.o(C.b.gaz(w),0)).toUpperCase()},
bVs:function bVs(){},
a9k:function a9k(){this.a=null},
aTc:function aTc(){},
oE:function oE(d,e,f){this.e=d
this.a=e
this.b=f},
aOt:function aOt(d){this.a=d},
aOu:function aOu(d){this.a=d},
bZf(d){var x=new B.a9R(d)
x.aHq(d)
return x},
a9R:function a9R(d){this.d=d
this.c=null},
aOq:function aOq(d){this.a=d},
aOr:function aOr(d){this.a=d},
aOs:function aOs(d){this.a=d},
R1:function R1(){},
aOf:function aOf(){},
aOg:function aOg(){},
aOh:function aOh(d){this.a=d},
aOe:function aOe(d){this.a=d},
cqB(d,e){var x=y.N
x=new B.abO(d,e,A.A(x,y.E),A.A(x,y.z))
x.aHA(d,e)
return x},
abO:function abO(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aTe:function aTe(d){this.a=d},
aTf:function aTf(d){this.a=d},
aTg:function aTg(d){this.a=d},
aTh:function aTh(d){this.a=d},
aTi:function aTi(d){this.a=d},
aTj:function aTj(d){this.a=d},
aTk:function aTk(d){this.a=d},
aTl:function aTl(d){this.a=d},
aTd:function aTd(d){this.a=d},
aTm:function aTm(d){this.a=d},
cqE(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d1(x,A.W(x).i("d1<1,aB>"))
x=J.cU(x,new B.aTq(),y.W)
return A.E(x,!0,x.$ti.i("aC.E"))},
cqD(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aE(x,new B.aTp(w))
return w},
cqC(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aE(x,new B.aTo(w))
return w},
aTq:function aTq(){},
aTp:function aTp(d){this.a=d},
aTo:function aTo(d){this.a=d},
abQ:function abQ(d){this.a=d},
aTr:function aTr(){},
bZP:function bZP(d){this.a=d},
cD0(){return C.b.n2(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bVA())!==-1},
bVA:function bVA(){},
c7V(){var x=A.a([],y.d),w=$.c7W
$.c7W=w+1
return new B.T3(w,x,D.aMW,$.ah())},
T3:function T3(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aTx:function aTx(d){this.a=d},
aTt:function aTt(d){this.a=d},
aTu:function aTu(d){this.a=d},
aTv:function aTv(d){this.a=d},
aTw:function aTw(){},
bZQ(d,e,f){return new B.T5(d,f,e,null)},
T5:function T5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
T6:function T6(){this.c=this.a=null},
aTy:function aTy(){},
aTA:function aTA(d){this.a=d},
aTz:function aTz(d){this.a=d},
c5R(d,e,f,g){var x,w={}
w.a=d
x=new B.a82(g.i("a82<0>"))
x.aH6(e,f,w,g)
return x},
a82:function a82(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aHJ:function aHJ(d,e){this.a=d
this.b=e},
aHI:function aHI(d){this.a=d},
YL:function YL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
beD:function beD(){},
ael:function ael(d){this.b=this.a=$
this.$ti=d},
aem:function aem(){},
bXX(d,e){return B.ckl(d,e)},
ckl(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bXX=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.Yp("ws")&&!d.Yp("wss"))throw A.l(A.fi(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.zw(r,A.iH(null,null,null,!1,y.D))
u=new A.aE($.aJ,y.cF)
p=new A.bg(u,y.V)
if(J.q(r.readyState,1))p.d8(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hJ(new B.Kb("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pm(r,"open",!1,y.C).gS(0).bg(0,new B.azk(p,q),y.H)
t=y.C
s=y.H
new A.pm(r,"error",!1,t).gS(0).bg(0,new B.azl(p,q),s)
A.hG(r,"message",new B.azm(q),!1,y.m)
new A.pm(r,"close",!1,t).gS(0).bg(0,new B.azn(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bXX,w)},
zw:function zw(d,e){this.a=d
this.b=e},
azk:function azk(d,e){this.a=d
this.b=e},
azl:function azl(d,e){this.a=d
this.b=e},
azm:function azm(d){this.a=d},
azn:function azn(d,e){this.a=d
this.b=e},
c_s(){return new B.Ka("Connection Closed")},
uB:function uB(){},
JJ:function JJ(d){this.a=d},
Fl:function Fl(d){this.a=d},
FL:function FL(d,e){this.a=d
this.b=e},
Kb:function Kb(d){this.a=d},
Ka:function Ka(d){this.a=d},
cjE(d){var x=null,w=$.aJ,v=new B.ael(y.Z),u=y.X,t=A.iH(x,x,x,!0,u),s=A.iH(x,x,x,!0,u)
v.a=B.c5R(new A.d6(s,A.x(s).i("d6<1>")),new A.M5(t),!0,u)
v.b=B.c5R(new A.d6(t,A.x(t).i("d6<1>")),new A.M5(s),!1,u)
v=new B.avN(new A.bg(new A.aE(w,y.d4),y.w),v)
v.aGR(d)
return v},
avN:function avN(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
avR:function avR(d){this.a=d},
avO:function avO(d){this.a=d},
avP:function avP(d){this.a=d},
avQ:function avQ(d,e){this.a=d
this.b=e},
avS:function avS(d){this.a=d},
asd:function asd(d,e){this.b=d
this.a=e},
afT:function afT(d){this.a=d},
cCz(d){switch(d){case"new":return D.aMJ
case"checking":return D.aMK
case"connected":return D.aMM
case"completed":return D.aML
case"failed":return D.Or
case"disconnected":return D.aMO
case"closed":return D.Os
case"count":return D.aMN}return D.Os},
cCA(d){switch(d){case"new":return D.Ot
case"gathering":return D.aMP
case"complete":return D.aMQ}return D.Ot},
cEW(d){switch(d){case"stable":return D.aMR
case"have-local-offer":return D.aMS
case"have-local-pranswer":return D.aMU
case"have-remote-offer":return D.aMT
case"have-remote-pranswer":return D.aMV
case"closed":return D.OC}return D.OC},
cEq(d){switch(d){case"new":return D.Ow
case"connecting":return D.Ox
case"connected":return D.Oy
case"closed":return D.uT
case"disconnected":return D.Ov
case"failed":return D.Ou}return D.uT},
cel(d){if(d==null)return null
return $.cFl.h(0,d)},
xu:function xu(d,e){this.a=d
this.b=e},
T_:function T_(d,e){this.a=d
this.b=e},
xs:function xs(d,e){this.a=d
this.b=e},
nz:function nz(d,e){this.a=d
this.b=e},
abR:function abR(d,e){this.a=d
this.b=e},
xt:function xt(d,e){this.a=d
this.b=e},
aTb:function aTb(){},
R2:function R2(){},
HD:function HD(){},
aOd:function aOd(){},
Iv:function Iv(d,e,f){this.a=d
this.b=e
this.c=f},
T0:function T0(){},
bZO:function bZO(){},
abP:function abP(){},
Iw:function Iw(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Iu:function Iu(d){this.b=d},
aTn:function aTn(d){this.d=d},
T1:function T1(){},
aTs:function aTs(){},
Cp:function Cp(d,e){this.a=d
this.b=e},
V2:function V2(d,e,f){this.a=d
this.b=e
this.d=f},
T2:function T2(d,e){this.b=d
this.c=e},
T4:function T4(d,e,f){this.a=d
this.b=e
this.c=f},
c0V(){var x=0,w=A.k(y.H),v
var $async$c0V=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c0V,w)},
bYS(d){var x=0,w=A.k(y.y)
var $async$bYS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.j(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bYS,w)},
aa8(d){var x=0,w=A.k(y.H),v
var $async$aa8=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b2X("enableSpeakerphone",A.T(["enable",d],y.N,v),v,v),$async$aa8)
case 2:return A.i(null,w)}})
return A.j($async$aa8,w)},
aQh(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aQh=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.k6(y.f.a(A.EI(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.c(e.V6(0,u),$async$aQh)
case 5:case 4:v=A.dt(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aQh,w)},
b2X(d,e,f,g){return B.cu1(d,e,f,g,f.i("0?"))},
cu1(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b2X=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b2W(),$async$b2X)
case 3:v=D.K3.c9(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b2X,w)},
b2W(){var x=0,w=A.k(y.H),v,u
var $async$b2W=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c9P?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.K3.c9("initialize",A.T(["options",A.A(v,u)],v,u),!1,y.H),$async$b2W)
case 4:$.c9P=!0
case 3:return A.i(null,w)}})
return A.j($async$b2W,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Gl.prototype={
D(d,e){this.a.D(0,e)},
dU(d,e){this.a.dU(d,e)},
ar(d){return this.a.ar(0)},
$iel:1}
B.UE.prototype={
kI(d){var x=A.cC("subscription"),w=A.iH(new B.aZv(x),null,null,!0,this.$ti.y[1])
x.b=d.i2(new B.aZw(this,w),w.gq8(w),w.grJ())
return new A.d6(w,A.x(w).i("d6<1>"))}}
B.ax6.prototype={}
B.Jg.prototype={}
B.a5V.prototype={}
B.w6.prototype={
T(){return new B.Y2(A.ba(y.N),C.U)}}
B.Y2.prototype={
a_(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a5()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.aYk(B.c7V(),B.c7V())
p.d!==$&&A.aI()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a5A(new A.d8(o,o,y.g),new A.d8(o,o,y.n))
p.e!==$&&A.aI()
p.e=v
x.ch=new B.bb3(p)
p.fy=!0
p.fx!==$&&A.aI()
p.fx=new B.a9k()
u=w.x
if(u!=null){t=$.ja()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.ja()
t=p.r
s=w.e
q=w.d
u.bjB(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.TR()
return}if(x.f)p.Rg()
p.rh()},
Rg(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Rg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.tj("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Rg)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Rg,w)},
l(){var x=this,w=x.cy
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
w.ea()
if(x.fy)w.hs()
w=$.ja()
if(!(w.r&&w.a===x.r&&!x.y)){B.bTE()
w=x.d
w===$&&A.e()
w.hs()
w=x.e
w===$&&A.e()
w.LI()}x.ab()},
TR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$TR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.am()
s.w=o.gtm()
o=$.ja()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.po(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aU(o,0,!1).ez(m)}B.cd3(s.r)
u=4
s.a.toString
o=$.am()
x=7
return A.c(o.bi("/messagerie/appels/"+s.r+"/signaux"),$async$TR)
case 7:r=e
for(o=J.ac(r),m=s.f;o.t();){q=o.gH(o)
p=B.bZZ(q)
m.D(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.m_(A.b("Appel termin\xe9"))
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
break}n.f=new B.baS(s)
n.r=new B.baT(s)
n.w=new B.baU(s)
s.z=!0
if(o)s.p(new B.baV())
s.dx=A.j4(C.cp,new B.baW(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.bU(n,A.x(n).i("bU<1>")).dj(s.gaoX())
o=o.w
s.fr=new A.bU(o,A.x(o).i("bU<1>")).dj(new B.baX())
s.cy=A.j4(C.ee,new B.baY(s))
s.wZ()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TR,w)},
aPo(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.df(C.ef,new B.bau(this))},
rh(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rh=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rh)
case 10:r=e
j=s.r=B.ax7(r).a
x=8
break
case 9:i=$.am()
x=11
return A.c(i.DL(j.c),$async$rh)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.ja()
i.bjo(j)
B.cd3(s.r)
if(s.a.f)i.Wn()
q=B.ax7(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.m_(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.am()
s.w=j.gtm()
g="ice"
s.a.toString
j=$.am()
p=j.Xe()
o=s.Iq()
x=12
return A.c(p,$async$rh)
case 12:n=e
m=B.cli(n)
x=15
return A.c(o,$async$rh)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.bax(s))
x=16
return A.c(A.i7(C.mE,null,y.z),$async$rh)
case 16:if(s.c==null){x=1
break}s.m_(null)
x=1
break
case 14:s.aPo()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.vN(A.T(["iceServers",m.a],y.N,y.z),!1),$async$rh)
case 17:j.f=new B.bay(s)
j.r=new B.baz(s)
j.w=new B.baA(s)
if(s.c==null){x=1
break}s.p(new B.baB(s))
i.bq0()
s.dx=A.j4(C.cp,new B.baC(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.bU(i,A.x(i).i("bU<1>")).dj(s.gaoX())
i=j.w
s.fr=new A.bU(i,A.x(i).i("bU<1>")).dj(new B.baD())
s.a.toString
i=$.am()
l=i.b
if(l!=null&&J.ar(l)!==0){s.a.toString
$.am()
j.VV(C.c.pk("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.j4(C.ee,new B.baE(s))
s.wZ()
u=2
x=6
break
case 4:u=3
f=t
k=A.a8(f)
if(s.c==null){x=1
break}A.pA().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.azr(A.t(k)))
j=s.c
j.toString
i=k instanceof A.cj?k.a:s.b_0(g)
j.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.m_(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rh,w)},
b_0(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Iq(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Iq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a1K(),$async$Iq)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.ED(!1),$async$Iq)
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
return A.j($async$Iq,w)},
a1K(){var x=0,w=A.k(y.y),v,u=this
var $async$a1K=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.auC(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a1K,w)},
wZ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wZ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.am()
x=7
return A.c(p.bi("/messagerie/appels/"+s.r+"/signaux"),$async$wZ)
case 7:r=e
for(p=J.ac(r);p.t();){q=p.gH(p)
s.aoY(B.bZZ(q))}u=2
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
return A.j($async$wZ,w)},
aoY(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Ji(d)
break
case"reponse":if(!t.a.f)return
v=B.cdW(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.V5(A.T(["sdp",v.a,"type",v.b],y.N,y.z)).bg(0,new B.bb_(t),y.a).h4(new B.bb0(t))
break
case"candidat_ice":u=B.cAH(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.V0(A.T(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.H9()
break
case"refuse":t.m_(A.b("Appel refus\xe9"))
break
case"annule":t.m_(A.b("Appel annul\xe9"))
break
case"termine":t.m_(A.b("Appel termin\xe9"))
break}},
H9(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$H9=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.q1(),$async$H9)
case 9:if(e)if(s.c!=null&&!s.y)s.p(new B.bat(s))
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
return A.c(q.Df(),$async$H9)
case 14:r=e
if(s.c!=null&&!s.y)s.Rv("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.m_(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$H9,w)},
Ji(d){return this.b6R(d)},
b6R(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ji=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cdW(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.q1(),$async$Ji)
case 9:if(f)if(s.c!=null&&!s.y)s.p(new B.baO(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.p(new B.baP(s))
$.ja().auZ("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Dg(A.T(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Ji)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Tl()
s.Rv("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.m_(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ji,w)},
Tl(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Tl=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.ea()
u.p(new B.baL(u,!1))
t=$.ja()
t.bs6()
s=u.Q
t.a9V(u.as,s)
B.c0V()
case 1:return A.i(v,w)}})
return A.j($async$Tl,w)},
wU(d,e,f){return this.aR3(d,e,f)},
Rv(d,e){return this.wU(d,e,!0)},
aR3(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wU=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.am()
x=6
return A.c(s.asY(t.r,e,d),$async$wU)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.m_(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wU,w)},
J6(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$J6=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
r=s.fx
r===$&&A.e()
r.ea()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.am()
x=9
return A.c(q.M3(r,"termine"),$async$J6)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bTE()
$.ja().Of()
r=s.c
if(r!=null)A.R(r,!1).cg()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$J6,w)},
amF(){var x=this
if(!x.x||x.y)return
$.ja().btD()
x.p(new B.baM(x))
$.aW.aZ$.push(new B.baN(x))},
m_(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.ea()
x=v.r
if(x.length!==0){v.a.toString
w=$.am()
w.M3(x,"termine").h4(new B.baZ())}if(d!=null&&v.c!=null)v.c.C(y.q).f.K(A.P(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.bTE()
$.ja().Of()
x=v.c
if(x!=null)A.R(x,!1).cg()},
Qn(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Qn=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a0N(u),$async$Qn)
case 2:if(v.c!=null)v.p(new B.bap(v,u))
$.ja().a9V(v.as,u)
return A.i(null,w)}})
return A.j($async$Qn,w)},
Qm(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Qm=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Qh(!v.as),$async$Qm)
case 2:u=$.ja()
t=v.Q
u.a9V(v.as,t)
return A.i(null,w)}})
return A.j($async$Qm,w)},
Qh(d){return this.aJn(d)},
aJn(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Qh=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.FN(d),$async$Qh)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a8(o)
A.pA().$1("Appel : haut-parleur impossible : "+A.azr(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.bam(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Qh,w)},
Az(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Az=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.CD(),$async$Az)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Pp(!0),$async$Az)
case 6:if(u.c==null||u.y){x=1
break}u.p(new B.ban(u))
$.ja().auY(!0)
u.Rv("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Pp(q),$async$Az)
case 7:if(u.c!=null)u.p(new B.bao(u,q))
$.ja().auY(q)
case 1:return A.i(v,w)}})
return A.j($async$Az,w)},
Gx(){var x=0,w=A.k(y.H),v=this,u
var $async$Gx=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Ve(),$async$Gx)
case 2:return A.i(null,w)}})
return A.j($async$Gx,w)},
aof(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.ja()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.bF(C.d.j(C.d.aq(x,60)),2,"0")+":"+C.c.bF(C.d.j(C.d.ak(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Qo(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Qo=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.CD(),$async$Qo)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.bas(u))
$.ja().auZ("video")
u.Rv("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Qo,w)},
Gg(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Gg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.PM(),$async$Gg)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bW(s)?A.b("Statistiques indisponibles pour cet appel."):B.cdd(s)
t=u.c
t.toString
x=4
return A.c(A.bG(null,null,!0,null,new B.bal(r),t,null,!0,y.H),$async$Gg)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Gg,w)},
GA(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$GA=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.CJ(),$async$GA)
case 5:if(u.c!=null)u.p(new B.baq())
x=1
break
case 4:x=6
return A.c(t.zd(),$async$GA)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.bar())
case 1:return A.i(v,w)}})
return A.j($async$GA,w)},
b1S(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,D.ahU,u,new B.baG(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.e2,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.b4(x?D.afb:D.af6,C.f,u,u)
t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.baH(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e2,u,u,u),u,u))}if(v.x){t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,D.ahR,u,new B.baI(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.e2,u,u,u),u,u))
t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,D.ahG,u,new B.baJ(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.e2,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.ej(D.qx,new B.baK(t),x,!1,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.po(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.em(p,B.bZQ(o.e,!1,D.OD),C.r,!1,p,q.gafh(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aV)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bK(A.H(A.a([new B.LB(x,v,u,56,p),C.Q,B.cbY(x,22),C.u,A.d(q.aof(),p,p,p,p,p,D.we,p,p,p)],y.p),C.n,C.h,C.H),p,p)}x=A.a([A.abe(0,x)],y.p)
if(q.ch)x.push(A.h4(p,A.mY(A.Q(12),B.bZQ(o.d,!0,D.OD),C.b1),160,p,p,16,16,110))
if(q.ch)x.push(A.h4(p,new A.av(36,36,A.aN(!1,D.ahT,C.k,p,C.o,p,p,p,p,q.gafh(),p,A.cr(C.a6G,p,p,p,p,C.P,C.cQ,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.h4(p,new B.X2(q.gamE(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.h4(24,B.ca9(q.ay,!0,v,o,q.gafk(),q.gafg(),q.gafi(),q.gafj(),q.galn(),q.gami(),!0),p,p,0,0,p,p))
x=A.eU(C.bx,x,C.i,C.bs,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.h4(p,A.oI(B.bZQ(o.e,!1,D.uV),0),1,p,0,p,0,1))
if(q.x)v.push(A.h4(p,new B.X2(q.gamE(),p),p,p,16,p,16,p))
o=B.cbY(q.a.e,24)
u=A.d(q.aof(),p,p,p,p,p,D.we,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.aq(A.bK(new B.LB(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.H(A.a([C.Q,o,C.u,new A.O(C.mM,u,p),t,B.ca9(q.ay,!1,r,s,q.gafk(),q.gafg(),q.gafi(),q.gafj(),q.galn(),q.gami(),q.x),C.Q],x),C.n,C.h,C.j))
v=A.eU(C.bx,v,C.i,C.bs,p)
o=v}return A.aSr(w,A.e5(p,C.m,A.fq(!0,o,C.P,!0),p,p,p),new B.bb1(q),y.K)}}
B.aid.prototype={
A(d){var x,w,v=this,u=null,t=A.Q(28),s=A.aq(new B.yr(C.rW,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.afd:D.afe,q=A.b("Appel vid\xe9o")
r=A.aq(new B.yr(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.aeZ:D.aeY
w=y.p
q=A.aa(A.a([s,r,A.aq(new B.yr(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.h,C.j)
x=A.b("Plus")
return A.a1(u,A.H(A.a([q,C.Q,A.aa(A.a([A.aq(new B.yr(C.Bt,!1,x,v.r?v.Q:u,u,u),1),A.aq(new B.yr(D.Bo,!1,A.b("Terminer"),v.as,C.e8,u),1),D.ade],w),C.n,C.h,C.j)],w),C.n,C.h,C.H),C.k,u,u,new A.ae(D.qx,u,u,t,u,u,C.x),u,u,u,C.AE,D.aa4,u,u,u)}}
B.X2.prototype={
A(d){var x=null
return A.H(A.a([new A.av(48,48,A.aN(!1,D.ahF,C.k,x,C.o,x,x,x,x,this.c,x,A.cr(C.jW,x,x,x,x,C.P,C.cQ,x,x)),x),C.af,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Sl,x,x,x)],y.p),C.n,C.h,C.H)}}
B.yr.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.jW
if(!r)x=C.f
else x=u.d?C.m:C.f
r=u.f
w=r==null?0.4:1
v=A.cr(s,t,t,t,t,C.P,C.cQ,t,t)
return A.oI(A.H(A.a([new A.av(72,72,A.aN(!1,A.b4(u.c,x,t,30),C.k,t,C.o,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.aUs,C.a9,t,t)],y.p),C.n,C.h,C.H),w)}}
B.LB.prototype={
T(){return new B.an_(null,null)}}
B.an_.prototype={
a_(){var x,w=this
w.a5()
x=A.c8(null,A.cK(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.NZ(0,!0)
w.d!==$&&A.aI()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cK(0,0,x?1100:2400,0)
w.NZ(0,!0)}},
l(){var x=this.d
x===$&&A.e()
x.l()
this.aGb()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.l4(v,x,v,v,t):A.l4(C.t,v,A.d(B.cds(u.c),v,v,v,v,v,A.K(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.A,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.av(r,r,A.i1(q,new B.bHM(w,s),u),v)}}
B.a2L.prototype={
l(){var x=this,w=x.bd$
if(w!=null)w.R(0,x.gf5())
x.bd$=null
x.ab()},
bK(){this.cD()
this.cv()
this.f6()}}
B.aYk.prototype={
ED(d){return this.brO(!1)},
brO(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$ED=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.io(0),$async$ED)
case 3:$.avc()
s=y.N
r=A.T(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.R1().zN(0,A.T(["audio",r,"video",!1],s,y.z)),$async$ED)
case 4:q=f
u.b=q
t.sA0(0,q)
case 1:return A.i(v,w)}})
return A.j($async$ED,w)},
vN(d,e){return this.bsC(d,!1)},
bsC(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vN=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.io(0),$async$vN)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.ED(!1),$async$vN)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.avc().a7V(d,A.A(y.N,y.z)),$async$vN)
case 6:t=v.a=g
s=u.FC(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.UY(0,p,u),$async$vN)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.BR(),$async$vN)
case 11:t.e=new B.aYm(v)
t.Q=new B.aYn(v)
t.d=new B.aYo(v)
return A.i(null,w)}})
return A.j($async$vN,w)},
aPf(d){var x,w,v,u=this
u.c=d
x=d.po(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sA0(0,d)
u.Gr()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sA0(0,d)
v=u.r
if(v!=null)v.$0()}}},
Gr(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Gr=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.OS(0)
if(m==null)m=C.Z
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aQh(n,s),$async$Gr)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a8(l)
A.pA().$1("Appel : volume distant impossible : "+A.azr(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Gr,w)},
BR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$BR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.T(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cqE(o)
m=B.cqD(o)
B.cqC(o)
r=new B.aTn(m)
q=r.d
if(q==null||J.ar(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.FR(r),$async$BR)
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
return A.j($async$BR,w)},
Df(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Df=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.an("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.W5(0),$async$Df)
case 3:t=e
x=4
return A.c(s.FP(0,t),$async$Df)
case 4:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Df,w)},
Dg(d){return this.biE(d)},
biE(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Dg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.an("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.FS(0,new B.Cp(d.h(0,"sdp"),d.h(0,"type"))),$async$Dg)
case 3:x=4
return A.c(s.W2(0),$async$Dg)
case 4:t=f
x=5
return A.c(s.FP(0,t),$async$Dg)
case 5:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Dg,w)},
V5(d){return this.bew(d)},
bew(d){var x=0,w=A.k(y.H),v=this,u
var $async$V5=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.an("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.FS(0,new B.Cp(d.h(0,"sdp"),d.h(0,"type"))),$async$V5)
case 2:return A.i(null,w)}})
return A.j($async$V5,w)},
V0(d){return this.beg(d)},
beg(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$V0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.UT(new B.Iv(A.aA(d.h(0,"candidate")),A.aA(d.h(0,"sdpMid")),A.eM(d.h(0,"sdpMLineIndex")))),$async$V0)
case 3:case 1:return A.i(v,w)}})
return A.j($async$V0,w)},
a0N(d){return this.aAs(d)},
aAs(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a0N=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.OS(0)
if(r==null)r=C.Z
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slk(0,t)
return A.i(null,w)}})
return A.j($async$a0N,w)},
FN(d){return this.aAh(d)},
aAh(d){var x=0,w=A.k(y.H),v=this
var $async$FN=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aa8(d),$async$FN)
case 2:v.CW=d
x=3
return A.c(v.Gr(),$async$FN)
case 3:return A.i(null,w)}})
return A.j($async$FN,w)},
Pp(d){return this.aA9(d)},
aA9(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Pp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.po(0)
if(s==null)s=C.Z
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slk(0,d)
return A.i(null,w)}})
return A.j($async$Pp,w)},
Ve(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Ve=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.po(0)
if(s==null)s=D.Ef
if(s.length===0){x=1
break}x=3
return A.c(B.bYS(C.b.gS(s)),$async$Ve)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Ve,w)},
q1(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$q1=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.po(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.avc()
m=y.N
l=y.S
x=7
return A.c(new B.R1().zN(0,A.T(["audio",!1,"video",A.T(["facingMode","user","width",A.T(["ideal",640],m,l),"height",A.T(["ideal",480],m,l),"frameRate",A.T(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$q1)
case 7:r=a2
q=J.c3a(r)
if(J.ar(q)===0){v=!1
x=1
break}p=J.fF(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dt(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.d_(m,y.H),$async$q1)
case 8:s.d.sA0(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.ciM(e,p,m),$async$q1)
case 9:o=a2
s.as=o
x=10
return A.c(s.BR(),$async$q1)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.c39(m)
if(m==null)m=C.Z
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3R(n)
if(!i.b(g)){f=new A.aE($.aJ,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$q1)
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
return A.j($async$q1,w)},
CD(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$CD=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.q1(),$async$CD)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Df(),$async$CD)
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
return A.j($async$CD,w)},
zd(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$zd=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.c3()===C.aS){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.avc()
x=7
return A.c(new B.R1().Fq(A.T(["video",!0,"audio",!1],y.N,y.z)),$async$zd)
case 7:q=a3
p=J.c3a(q)
if(J.ar(p)===0){v=!1
x=1
break}o=J.fF(p)
l=s.b
k=l==null?null:l.po(0)
n=k==null?D.Ef:k
s.ax=J.ar(n)!==0?J.fF(n):null
x=8
return A.c(r.a_h(o),$async$zd)
case 8:s.at=q
s.ay=!0
s.d.sA0(0,q)
x=9
return A.c(s.BR(),$async$zd)
case 9:o.c=new B.aYl(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.c39(l)
if(l==null)l=C.Z
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3R(m)
if(!g.b(e)){d=new A.aE($.aJ,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$zd)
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
return A.j($async$zd,w)},
CJ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$CJ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a_h(q),$async$CJ)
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
o=o==null?null:o.FC(0)
if(o==null)o=C.Z
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3R(p)
if(!k.b(i)){h=new A.aE($.aJ,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$CJ)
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
s.d.sA0(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$CJ,w)},
PM(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$PM=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aQ
x=1
break}u=4
x=7
return A.c(J.cjc(o),$async$PM)
case 7:r=e
q=B.cEF(r,s.Q)
s.Q=q
A.pA().$1("Appel : statistiques : "+B.cdd(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aQ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$PM,w)},
hs(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hs=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.FC(0)
if(p==null)p=C.Z
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3R(r)
if(!m.b(k)){j=new A.aE($.aJ,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hs)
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
return A.c(B.aa8(!1),$async$hs)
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
p=p==null?null:p.ar(0)
x=20
return A.c(y.x.b(p)?p:A.d_(p,y.H),$async$hs)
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
p=p==null?null:p.FC(0)
if(p==null)p=C.Z
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3R(q)
if(!m.b(k)){j=new A.aE($.aJ,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hs)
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
return A.c(s.d.l(),$async$hs)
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
return A.c(s.e.l(),$async$hs)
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
return A.j($async$hs,w)}}
B.a5A.prototype={
gbgM(){return this.b!=null&&!this.e},
VV(d,e){return this.bgN(d,e)},
bgN(d,e){var x=0,w=A.k(y.H),v=this
var $async$VV=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.Gq(),$async$VV)
case 2:return A.i(null,w)}})
return A.j($async$VV,w)},
Gq(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Gq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.ar(r)===0){x=1
break}u=4
q=B.cjE(B.bXX(A.cs(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$Gq)
case 7:s.f=0
p=s.y
if(p!=null&&J.ar(p)!==0)try{o=y.N
q.gkp().a.D(0,C.a8.fz(A.T(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d6(o,A.x(o).i("d6<1>")).bE(s.gb5Y(),!0,s.gb49(),new B.aAp(s))
u=2
x=6
break
case 4:u=3
m=t
s.a4H()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Gq,w)},
b5Z(d){var x,w,v,u
try{x=C.a8.di(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.o(x,"type"),"signal_appel"))return
w=J.o(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bZZ(w))}catch(u){}},
a4H(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.auJ[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.df(A.cK(0,0,0,x),new B.aAq(w))},
LI(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$LI=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.d_(s,y.H),$async$LI)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkp().ar(0)
x=7
return A.c(y._.b(s)?s:A.d_(s,y.z),$async$LI)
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
return A.j($async$LI,w)}}
B.a9k.prototype={
tj(d){return this.bpa(d)},
bpa(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$tj=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a4q():r).aS(0),$async$tj)
case 6:r=t.a
r.toString
x=7
return A.c(r.wh(A.vz(A.cs("asset:///"+d,0,null),null,null),null,!0),$async$tj)
case 7:x=8
return A.c(t.a.jd(C.JI),$async$tj)
case 8:x=9
return A.c(t.a.iy(1),$async$tj)
case 9:x=10
return A.c(t.a.ed(0),$async$tj)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a8(p)
A.pA().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$tj,w)},
ea(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$ea=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aS(0)
x=6
return A.c(y.x.b(s)?s:A.d_(s,y.H),$async$ea)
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
return A.j($async$ea,w)},
hs(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hs=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.d_(s,y.H),$async$hs)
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
return A.j($async$hs,w)}}
B.aTc.prototype={
a7V(d,e){return this.bii(d,e)},
bii(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a7V=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.T(["mandatory",A.A(r,r),"optional",A.a([A.T(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iA(u,y.N,y.z)
t.v(0,d)
s=new r(y.m.a(A.bP(t)))
t=J.m(s)
v=B.cqB(C.dM.gqf().bI(new A.fa(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a7V,w)}}
B.oE.prototype={
OS(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d1(w,A.W(w).i("d1<1,aB>"))
J.fE(w,new B.aOt(x))
return x},
po(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d1(w,A.W(w).i("d1<1,aB>"))
J.fE(w,new B.aOu(x))
return x},
FC(d){var x=A.E(this.OS(0),!0,y.G)
C.b.v(x,this.po(0))
return x}}
B.a9R.prototype={
aHq(d){var x=this,w=x.d
w.addEventListener("ended",A.bN(new B.aOq(x)))
w.addEventListener("mute",A.bN(new B.aOr(x)))
w.addEventListener("unmute",A.bN(new B.aOs(x)))},
slk(d,e){this.d.enabled=e},
V6(d,e){return this.bez(0,e)},
bez(d,e){var x=0,w=A.k(y.H),v=this
var $async$V6=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dr(v.d.applyConstraints(y.m.a(A.bP(e))),y.X),$async$V6)
case 2:return A.i(null,w)}})
return A.j($async$V6,w)},
aS(d){var x=0,w=A.k(y.H),v=this
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aS,w)}}
B.R1.prototype={
zN(d,e){return this.azl(0,e)},
azl(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zN=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cD0())if(y.f.b(e.h(0,"video"))&&J.o(e.h(0,"video"),"facingMode")!=null)J.fG(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aOf())
e.ce(0,"audio",new B.aOg())}catch(a0){A.pz("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eR(e.h(0,"audio"),i,i).aw(0,"optional")&&y.F.b(J.o(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.o(e.h(0,"audio"),"optional")
r=A.A(y.N,y.z)
J.fE(s,new B.aOh(r))
J.fG(e.h(0,"audio"),"optional")
J.mL(e.h(0,"audio"),r)}}catch(a0){q=A.a8(a0)
p=A.bk(a0)
A.pz("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bP(e)
x=10
return A.c(A.dr(o.getUserMedia(h.a(n)),h),$async$zN)
case 10:m=a2
i=m
h=i.id
v=new B.oE(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dr(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zN)
case 11:l=a2
h=l
g=h.id
v=new B.oE(h,g,"local")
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
return A.j($async$zN,w)},
Fq(d){return this.ayJ(d)},
ayJ(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Fq=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bP(d)
n=y.m
x=10
return A.c(A.dr(s.getDisplayMedia(n.a(r)),n),$async$Fq)
case 10:q=f
n=q
m=n.id
v=new B.oE(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bP(A.T(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dr(n.getUserMedia({video:m,audio:l}),y.m),$async$Fq)
case 11:p=f
l=p
m=l.id
v=new B.oE(l,m,"local")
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
return A.j($async$Fq,w)}}
B.abO.prototype={
aHA(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.bN(new B.aTe(x)))
w.addEventListener("icecandidate",A.bN(new B.aTf(x)))
w.addEventListener("iceconnectionstatechange",A.bN(new B.aTg(x)))
w.onicegatheringstatechange=A.bN(new B.aTh(x))
w.addEventListener("signalingstatechange",A.bN(new B.aTi(x)))
if(!$.c1J())w.addEventListener("connectionstatechange",A.bN(new B.aTj(x)))
w.addEventListener("negotiationneeded",A.bN(new B.aTk(x)))
w.addEventListener("track",A.bN(new B.aTl(x)))},
W5(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$W5=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dr(s.createOffer(y.m.a(A.bP(A.A(y.N,y.z)))),y.A),$async$W5)
case 3:t=f
v=new B.Cp(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$W5,w)},
W2(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$W2=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dr(s.createAnswer(y.m.a(A.bP(A.A(y.N,y.z)))),y.A),$async$W2)
case 3:t=f
v=new B.Cp(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$W2,w)},
FP(d,e){return this.aAm(0,e)},
aAm(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$FP=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dr(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$FP)
case 2:return A.i(null,w)}})
return A.j($async$FP,w)},
FS(d,e){return this.aAC(0,e)},
aAC(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$FS=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dr(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$FS)
case 2:return A.i(null,w)}})
return A.j($async$FS,w)},
UT(d){return this.bdP(d)},
bdP(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$UT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dr(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$UT)
case 2:return A.i(null,w)}})
return A.j($async$UT,w)},
P4(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$P4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dr(r.getStats(),y.m),$async$P4)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a35(new B.aTm(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$P4,w)},
ar(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$ar=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dt(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ar,w)},
UY(d,e,f){return this.beb(0,e,f)},
beb(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$UY=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.abQ(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$UY,w)}}
B.abQ.prototype={
a_h(d){return this.bu5(d)},
bu5(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a_h=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a8(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a_h,w)},
FR(d){return this.aAu(d)},
aAu(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$FR=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.W(o).i("a5<1,al<n,@>>")
n=A.bP(A.E(new A.a5(o,new B.aTr(),n),!0,n.i("aC.E")))
o=n==null?A.bP([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dr(p.setParameters(r),y.X),$async$FR)
case 7:x=8
return A.c(A.dt(!0,y.y),$async$FR)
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
return A.j($async$FR,w)}}
B.bZP.prototype={
aS(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a8(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aS,w)}}
B.T3.prototype={
savb(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.DZ()
if(x!=null)x.style.objectFit=e},
ap4(){var x=this,w=x.DZ(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.arX(u,x.z!=null,0,t))},
sA0(d,e){var x,w,v,u,t=this
if(e==null){x=t.DZ()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.po(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ac(y.l.b(x)?x:new A.d1(x,A.W(x).i("d1<1,aB>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.OS(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ac(y.l.b(x)?x:new A.d1(x,A.W(x).i("d1<1,aB>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aQY()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.DZ()
if(u!=null){u.srcObject=t.x
x=t.DZ()
x.toString
t.aeZ(x)}t.sn(0,t.a.bhh(t.z!=null))},
aQY(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
DZ(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].Y(0)
q=u.DZ()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eI()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$l,w)},
io(d){var x=0,w=A.k(y.H),v=this
var $async$io=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.MM()
$.rv().vS("RTCVideoRenderer-"+v.Q,new B.aTx(v),!0)
return A.i(null,w)}})
return A.j($async$io,w)},
aeZ(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.T5.prototype={
T(){return new B.T6()}}
B.T6.prototype={
a_(){var x,w,v=this
v.a5()
v.a.c.aa(0,v.gb0B())
x=v.a
w=x.c
w.as=x.e
w.savb(0,x.d===D.uV?"contain":"cover")},
b0C(){if(this.c!=null)this.p(new B.aTy())},
l(){if(this.c!=null)this.ab()},
aY(d){var x,w
this.ba(d)
A.df(A.cK(0,0,10,0),new B.aTA(this))
x=this.a
w=x.c
w.savb(0,x.d===D.uV?"contain":"cover")},
A(d){return new A.qi(new B.aTz(this),null)}}
B.a82.prototype={
aH6(d,e,f,g){var x=this,w=$.aJ
x.a!==$&&A.aI()
x.a=new B.YL(d,x,new A.bg(new A.aE(w,y.c),y.u),e)
if(f.a.giI())f.a=new B.UE(g.i("@<0>").aO(g).i("UE<1,2>")).kI(f.a)
w=A.iH(null,new B.aHJ(f,x),null,!0,g)
x.b!==$&&A.aI()
x.b=w},
alb(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.ar(0)}}
B.YL.prototype={
D(d,e){if(this.e)throw A.l(A.an("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dU(d,e){if(this.e)throw A.l(A.an("Cannot add event after closing."))
if(this.d)return
this.aTD(d,e)},
hl(d){return this.dU(d,null)},
aTD(d,e){var x=this
if(x.w){x.a.a.dU(d,e)
return}x.c.jV(d,e)
x.alc()
x.b.alb()
x.a.a.ar(0).h4(new B.beD())},
ar(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.alb()
x.c.d8(0,x.a.a.ar(0))}return x.c.a},
alc(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$iel:1}
B.ael.prototype={}
B.aem.prototype={}
B.zw.prototype={
age(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.FL(d,e))
x.ar(0)},
acI(d){var x
if((this.b.b&4)!==0)throw A.l(B.c_s())
x=A.bP(d)
x.toString
this.a.send(x)},
y9(d,e,f){return this.bgr(0,e,f)},
bgr(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$y9=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.c_s())
u.ar(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$y9,w)},
$ic_r:1}
B.uB.prototype={}
B.JJ.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.JJ&&e.a===this.a},
gE(d){return C.c.gE(this.a)}}
B.Fl.prototype={
m(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Fl&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gE(d){return A.hc(this.a)},
j(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.FL.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.FL&&e.a===this.a&&e.b===this.b},
gE(d){return A.hc([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Kb.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibm:1}
B.Ka.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.avN.prototype={
gkp(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aR()
v=w.w=new B.asd(w,x)}return v},
aGR(d){d.it(0,new B.avR(this),new B.avS(this),y.a)}}
B.asd.prototype={
ar(d){var x=this.b
x.e=x.d=null
return this.aCs(0)}}
B.afT.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibm:1}
B.xu.prototype={
J(){return"RTCSignalingState."+this.b}}
B.T_.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.xs.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.nz.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abR.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.xt.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aTb.prototype={}
B.R2.prototype={}
B.HD.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aOd.prototype={}
B.Iv.prototype={}
B.T0.prototype={}
B.bZO.prototype={}
B.abP.prototype={}
B.Iw.prototype={}
B.Iu.prototype={}
B.aTn.prototype={}
B.T1.prototype={}
B.aTs.prototype={}
B.Cp.prototype={}
B.V2.prototype={}
B.T2.prototype={}
B.T4.prototype={
arX(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.T4(x,w,v)},
bhh(d){return this.arX(null,d,null,null)},
j(d){var x=this
return A.a6(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aw<~>()","~()","~(Jg)","by(Iv)","by(T2)","by(nz)","~(@)","oE(@)","Iu(aB)","al<n,@>(Iw)","by(c_r)","~(uB)"])
B.aZv.prototype={
$0(){return J.ciP(this.a.bc())},
$S:1}
B.aZw.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a8(v)
if(y.i.b(u)){x=u
w=A.bk(v)
this.b.dU(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bUl.prototype={
$1(d){var x,w,v,u=$.am().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a8.fz(A.T(["type","termine","contenu",A.A(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.bUk.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.ax8.prototype={
$1(d){if(d==null)return null
return A.ck(J.m(d))},
$S:135}
B.bb3.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bb2())},
$S:0}
B.bb2.prototype={
$0(){},
$S:0}
B.baS.prototype={
$1(d){this.a.wU("candidat_ice",d,!1)},
$S:159}
B.baT.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.baR(x))},
$S:0}
B.baR.prototype={
$0(){return this.a.id=!0},
$S:0}
B.baU.prototype={
$0(){this.a.m_(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.baV.prototype={
$0(){},
$S:0}
B.baW.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.p(new B.baQ(x,w))},
$S:38}
B.baQ.prototype={
$0(){return this.a.cx=new A.aU(Date.now(),0,!1).ez(this.b)},
$S:0}
B.baX.prototype={
$1(d){},
$S:193}
B.baY.prototype={
$1(d){this.a.wZ()},
$S:38}
B.bau.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wU("annule",C.aQ,!1)
x.m_(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bax.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bay.prototype={
$1(d){this.a.wU("candidat_ice",d,!1)},
$S:159}
B.baz.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.baw(x))},
$S:0}
B.baw.prototype={
$0(){return this.a.id=!0},
$S:0}
B.baA.prototype={
$0(){this.a.m_(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.baB.prototype={
$0(){return this.a.z=!0},
$S:0}
B.baC.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.p(new B.bav(x,w))},
$S:38}
B.bav.prototype={
$0(){return this.a.cx=new A.aU(Date.now(),0,!1).ez(this.b)},
$S:0}
B.baD.prototype={
$1(d){},
$S:193}
B.baE.prototype={
$1(d){this.a.wZ()},
$S:38}
B.bb_.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Tl()},
$S:37}
B.bb0.prototype={
$1(d){this.a.m_(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.bat.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.baO.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.baP.prototype={
$0(){return this.a.at=!0},
$S:0}
B.baL.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aU(Date.now(),0,!1)
x.cx=C.U},
$S:0}
B.baM.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.baN.prototype={
$1(d){var x=this.a.c
if(x!=null)A.R(x,!1).cg()},
$S:7}
B.baZ.prototype={
$1(d){return A.A(y.N,y.z)},
$S:181}
B.bap.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bam.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.ban.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bao.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bas.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bal.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e2,x,x,x),v=this.a,u=A.dA(A.d(v,x,x,x,x,x,C.e2,x,x,x),x,C.r,x,x,C.I)
return A.bI(A.a([A.aS(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.baj(d),x,x),A.aS(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bak(v,d),x,x)],y.p),D.qx,u,x,w)},
$S:6}
B.baj.prototype={
$0(){return A.R(this.a,!1).cg()},
$S:0}
B.bak.prototype={
$0(){var x,w,v=null
A.vT(new A.pR(this.a))
x=this.b
A.R(x,!1).cg()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.K(A.P(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.baq.prototype={
$0(){},
$S:0}
B.bar.prototype={
$0(){},
$S:0}
B.baG.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).cg()
x.Gx()},
$S:0}
B.baH.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).cg()
x.GA()},
$S:0}
B.baI.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).cg()
x.Gg()},
$S:0}
B.baJ.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).N5().bg(0,new B.baF(x),y.H)},
$S:0}
B.baF.prototype={
$1(d){return this.a.amF()},
$S:12}
B.baK.prototype={
$1(d){return A.fq(!0,A.H(this.a,C.n,C.h,C.H),C.P,!0)},
$S:138}
B.bb1.prototype={
$2(d,e){if(!d)this.a.J6()},
$S:244}
B.bHM.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c9l(A.a1(u,u,C.k,u,u,new A.ae(u,u,A.c_(C.t.b5(t*(1-s)),3),u,u,u,C.b0),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a1(u,u,C.k,u,u,new A.ae(u,u,A.c_(C.t,2),u,u,u,C.b0),u,w,u,u,u,u,u,w)
e.toString
return A.eU(C.X,A.a([s,w,e],y.p),C.i,C.bs,u)},
$S:1105}
B.bUO.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aK(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1106}
B.aYm.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.T(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aYn.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aPf(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aYo.prototype={
$1(d){var x
if(d===D.Or){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aYl.prototype={
$0(){var x=this.a
if(x.ay){x.CJ()
x=x.ch
if(x!=null)x.$0()}},
$S:28}
B.aAp.prototype={
$1(d){return this.a.a4H()},
$S:21}
B.aAq.prototype={
$0(){var x=this.a
if(!x.e)x.Gq()},
$S:0}
B.bVs.prototype={
$1(d){return d.length!==0},
$S:8}
B.aOt.prototype={
$1(d){return this.a.push(B.bZf(d))},
$S:21}
B.aOu.prototype={
$1(d){return this.a.push(B.bZf(d))},
$S:21}
B.aOq.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:26}
B.aOr.prototype={
$1(d){},
$S:26}
B.aOs.prototype={
$1(d){},
$S:26}
B.aOf.prototype={
$0(){return!1},
$S:35}
B.aOg.prototype={
$0(){return!1},
$S:35}
B.aOh.prototype={
$1(d){J.fE(d,new B.aOe(this.a))},
$S:159}
B.aOe.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:45}
B.aTe.prototype={
$1(d){},
$S:26}
B.aTf.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Iv(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:26}
B.aTg.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cCz(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.c1J())switch(w.cx.a){case 0:w.cy=D.Ow
break
case 1:w.cy=D.Ox
break
case 3:w.cy=D.Oy
break
case 5:w.cy=D.Ou
break
case 6:w.cy=D.Ov
break
case 7:w.cy=D.uT
break
default:break}},
$S:33}
B.aTh.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cCA(w.iceGatheringState)},
$S:33}
B.aTi.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cEW(w.signalingState)},
$S:33}
B.aTj.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cEq(w.connectionState)},
$S:33}
B.aTk.prototype={
$1(d){},
$S:33}
B.aTl.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bZf(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d1(w,A.W(w).i("d1<1,aB>"))
v=J.cU(w,new B.aTd(v),y.h)
u.$1(new B.T2(A.E(v,!0,v.$ti.i("aC.E")),x))}},
$S:26}
B.aTd.prototype={
$1(d){return new B.oE(d,d.id,this.a.as)},
$S:z+7}
B.aTm.prototype={
$2(d,e){var x,w,v=y.M.a(A.EI(d)),u=A.A(y.N,y.z)
for(x=v.ge4(v),x=x.ga0(x);x.t();){w=x.gH(x)
u.k(0,J.m(w.a),w.b)}this.a.push(new B.V2(d.id,d.type,u))},
$S:1107}
B.aTq.prototype={
$1(d){var x,w="id",v=y.f.a(A.EI(d)),u=J.dg(v)
if(u.aw(v,w))u.k(v,w,C.e.B(A.iM(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Iu(x)},
$S:z+8}
B.aTp.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.EI(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bj(j)
x=d.maxFramerate
x=x==null?o:A.bj(x)
w=d.minBitrate
w=w==null?o:A.bj(w)
v=d.numTemporalLayers
v=v==null?o:A.bj(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bj(t)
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
k=B.cel(p.h(0,"priority"))
l=k==null?D.uU:k
this.a.push(new B.Iw(q,r,s,u,t,v,w,x,j,l,B.cel(p.h(0,"networkPriority"))))},
$S:21}
B.aTo.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bj(v)
u=d.parameters
u=u==null?s:A.EI(u)
t=y.z
t=A.T(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abP())},
$S:21}
B.aTr.prototype={
$1(d){var x,w,v=A.A(y.N,y.z)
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
x=$.cit()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bVA.prototype={
$1(d){return J.io(self.window.navigator.userAgent,A.bO(d,!1,!1))},
$S:8}
B.aTx.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].Y(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aeZ(t)
v=y.bU.c
w.push(A.hG(t,"canplay",new B.aTt(x),!1,v))
w.push(A.hG(t,"resize",new B.aTu(x),!1,v))
w.push(A.hG(t,"error",new B.aTv(t),!1,v))
w.push(A.hG(t,"ended",new B.aTw(),!1,v))
return t},
$S:150}
B.aTt.prototype={
$1(d){this.a.ap4()},
$S:21}
B.aTu.prototype={
$1(d){this.a.ap4()},
$S:21}
B.aTv.prototype={
$1(d){var x,w,v=this.a.error
A.pz("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.JM.h(0,A.au(v,"code"))
x.toString
w=!J.q(A.au(v,"message"),"")?A.au(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.ns(x,C.JL.h(0,A.au(v,"code")),w,null))},
$S:22}
B.aTw.prototype={
$1(d){},
$S:21}
B.aTy.prototype={
$0(){},
$S:0}
B.aTA.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aTz.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aIy("RTCVideoRenderer-"+w.Q)
else w=A.a1(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bK(A.a1(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1108}
B.aHJ.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.i2(w.gld(w),new B.aHI(v),w.grJ())},
$S:0}
B.aHI.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.alc()
x=x.b
x===$&&A.e()
x.ar(0)},
$S:0}
B.beD.prototype={
$1(d){},
$S:24}
B.azk.prototype={
$1(d){this.a.d8(0,this.b)},
$S:26}
B.azl.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hJ(new B.Kb("Failed to connect WebSocket"))
else this.b.age(1006,"error")},
$S:26}
B.azm.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cC("data")
if(typeof x==="string")w.b=new B.JJ(A.bM(x))
else if(typeof x==="object"&&A.c6r(y.m.a(x),"ArrayBuffer"))w.b=new B.Fl(A.Rp(y.R.a(x),0,null))
else throw A.l(A.an("unexpected message type: "+J.aF(x).j(0)))
v.D(0,w.bc())},
$S:22}
B.azn.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d8(0,this.b)
this.b.age(d.code,d.reason)},
$S:26}
B.avR.prototype={
$1(d){var x=d.b,w=this.a
new A.d6(x,A.x(x).i("d6<1>")).dj(new B.avO(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d6(x,A.x(x).i("d6<1>")).bps(new B.avP(d),new B.avQ(w,d))
w.f.dh(0)},
$S:z+10}
B.avO.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.JJ
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.D(0,w)
break $label0$0}x=d instanceof B.Fl
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.D(0,v)
break $label0$0}if(d instanceof B.FL){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ar(0)}}},
$S:z+11}
B.avP.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ag(B.c_s())
s=A.bP(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.acI(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.acI(new Uint8Array(A.bC(u)))
break $label1$1}t=A.aZ("Cannot send "+J.aF(d).j(0))
throw A.l(t)}}catch(r){if(!(A.a8(r) instanceof B.Ka))throw r}},
$S:16}
B.avQ.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.y9(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a8(q) instanceof B.Ka))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.avS.prototype={
$1(d){var x,w=d instanceof A.VN?d:new B.afT(J.m(d)),v=this.a
v.f.hJ(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hl(w)
v=v.a
v===$&&A.e()
v.ar(0)},
$S:33};(function aliases(){var x=B.Gl.prototype
x.aCs=x.ar
x=B.a2L.prototype
x.aGb=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Y2.prototype,"gaoX","aoY",2)
w(v,"gami","J6",0)
w(v,"gamE","amF",1)
w(v,"gafj","Qn",0)
w(v,"gafi","Qm",0)
w(v,"gafg","Az",0)
w(v,"gafh","Gx",0)
w(v,"gafk","Qo",0)
w(v,"galn","b1S",1)
x(v=B.a5A.prototype,"gb5Y","b5Z",6)
w(v,"gb49","a4H",1)
w(B.T3.prototype,"ge3","l",0)
w(B.T6.prototype,"gb0B","b0C",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a2,[B.Gl,B.ax6,B.Jg,B.a5V,B.aYk,B.a5A,B.a9k,B.aTb,B.R2,B.HD,B.aOd,B.T0,B.T1,B.aTs,B.aem,B.YL,B.ael,B.zw,B.uB,B.Kb,B.afT,B.Iv,B.bZO,B.abP,B.Iw,B.Iu,B.aTn,B.Cp,B.V2,B.T2,B.T4])
v(B.UE,A.fW)
w(A.zH,[B.aZv,B.bUk,B.bb3,B.bb2,B.baT,B.baR,B.baU,B.baV,B.baQ,B.bau,B.bax,B.baz,B.baw,B.baA,B.baB,B.bav,B.bat,B.baO,B.baP,B.baL,B.baM,B.bap,B.bam,B.ban,B.bao,B.bas,B.baj,B.bak,B.baq,B.bar,B.baG,B.baH,B.baI,B.baJ,B.aYl,B.aAq,B.aOf,B.aOg,B.aTy,B.aTA,B.aHJ,B.aHI,B.avQ])
w(A.pS,[B.aZw,B.bUl,B.ax8,B.baS,B.baW,B.baX,B.baY,B.bay,B.baC,B.baD,B.baE,B.bb_,B.bb0,B.baN,B.baZ,B.bal,B.baF,B.baK,B.bUO,B.aYm,B.aYn,B.aYo,B.aAp,B.bVs,B.aOt,B.aOu,B.aOq,B.aOr,B.aOs,B.aOh,B.aTe,B.aTf,B.aTg,B.aTh,B.aTi,B.aTj,B.aTk,B.aTl,B.aTd,B.aTq,B.aTp,B.aTo,B.aTr,B.bVA,B.aTx,B.aTt,B.aTu,B.aTv,B.aTw,B.beD,B.azk,B.azl,B.azm,B.azn,B.avR,B.avO,B.avP,B.avS])
w(A.a3,[B.w6,B.LB,B.T5])
w(A.a7,[B.Y2,B.a2L,B.T6])
w(A.O6,[B.bb1,B.bHM,B.aOe,B.aTm,B.aTz])
w(A.a_,[B.aid,B.X2,B.yr])
v(B.an_,B.a2L)
v(B.aTc,B.aTb)
v(B.oE,B.R2)
v(B.a9R,B.HD)
v(B.R1,B.aOd)
v(B.abO,B.T0)
v(B.abQ,B.T1)
v(B.bZP,B.aTs)
v(B.T3,A.dC)
w(B.aem,[B.a82,B.avN])
w(B.uB,[B.JJ,B.Fl,B.FL])
v(B.Ka,B.Kb)
v(B.asd,B.Gl)
w(A.ajR,[B.xu,B.T_,B.xs,B.nz,B.abR,B.xt])
x(B.a2L,A.f5)})()
A.arQ(b.typeUniverse,JSON.parse('{"Gl":{"el":["1"]},"UE":{"fW":["1","2"],"fW.S":"1","fW.T":"2"},"LB":{"a3":[],"p":[]},"w6":{"a3":[],"p":[]},"Y2":{"a7":["w6"]},"aid":{"a_":[],"p":[]},"X2":{"a_":[],"p":[]},"yr":{"a_":[],"p":[]},"an_":{"a7":["LB"]},"oE":{"R2":[]},"a9R":{"HD":[]},"abO":{"T0":[]},"abQ":{"T1":[]},"T3":{"dC":["T4"],"b3":[]},"T5":{"a3":[],"p":[]},"T6":{"a7":["T5"]},"YL":{"el":["1"]},"zw":{"c_r":[]},"JJ":{"uB":[]},"Fl":{"uB":[]},"FL":{"uB":[]},"Kb":{"bm":[]},"Ka":{"bm":[]},"asd":{"el":["@"]},"afT":{"bm":[]}}'))
A.caO(b.typeUniverse,JSON.parse('{"Gl":1,"YL":1,"aem":1}'))
var y=(function rtii(){var x=A.ax
return{b:x("zw"),L:x("bm"),_:x("aw<@>"),x:x("aw<~>"),T:x("C<al<n,J>>"),t:x("C<al<n,@>>"),Q:x("C<HD>"),B:x("C<abP>"),O:x("C<Iw>"),o:x("C<V2>"),d:x("C<jr<@>>"),s:x("C<n>"),p:x("C<p>"),r:x("C<a2?>"),m:x("aB"),M:x("QK<a2?,a2?>"),l:x("F<aB>"),F:x("F<al<n,@>>"),J:x("F<V2>"),j:x("F<@>"),I:x("F<w>"),P:x("al<n,@>"),f:x("al<@,@>"),E:x("R2"),G:x("HD"),h:x("oE"),R:x("qs"),a:x("by"),K:x("a2"),W:x("Iu"),Y:x("T0"),e:x("T1"),v:x("Cp"),Z:x("ael<a2?>"),N:x("n"),i:x("r1"),k:x("fC"),D:x("uB"),U:x("af<n>"),g:x("d8<Jg>"),n:x("d8<~>"),V:x("bg<zw>"),u:x("bg<@>"),w:x("bg<~>"),bU:x("Y9<aB>"),C:x("pm<aB>"),cF:x("aE<zw>"),c:x("aE<@>"),d4:x("aE<~>"),q:x("Ek"),y:x("J"),z:x("@"),S:x("w"),A:x("aB?"),cO:x("al<n,@>?"),X:x("a2?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qx=new A.L(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.a6J=new B.a5V(C.bQ)
D.aa4=new A.S(8,20,8,20)
D.ade=new A.eI(1,C.bg,C.vM,null)
D.Bo=new A.ab(57639,"MaterialIcons",null,!1)
D.aeY=new A.ab(58337,"MaterialIcons",null,!1)
D.aeZ=new A.ab(58341,"MaterialIcons",null,!1)
D.af6=new A.ab(58721,"MaterialIcons",null,!0)
D.afb=new A.ab(58888,"MaterialIcons",null,!1)
D.afd=new A.ab(59048,"MaterialIcons",null,!1)
D.afe=new A.ab(59049,"MaterialIcons",null,!1)
D.ahG=new A.ap(C.rT,null,C.f,null,null)
D.ahF=new A.ap(C.rT,28,C.f,null,null)
D.afj=new A.ab(61044,"MaterialIcons",null,!1)
D.ahR=new A.ap(D.afj,null,C.f,null,null)
D.BB=new A.ab(58923,"MaterialIcons",null,!1)
D.ahU=new A.ap(D.BB,null,C.f,null,null)
D.ahT=new A.ap(D.BB,20,C.f,null,null)
D.auJ=A.a(x([1,2,4,8,16]),A.ax("C<w>"))
D.Ef=A.a(x([]),y.Q)
D.K3=new A.fL("FlutterWebRTC.Method",C.be,null)
D.aMJ=new B.nz(0,"RTCIceConnectionStateNew")
D.aMK=new B.nz(1,"RTCIceConnectionStateChecking")
D.aML=new B.nz(2,"RTCIceConnectionStateCompleted")
D.aMM=new B.nz(3,"RTCIceConnectionStateConnected")
D.aMN=new B.nz(4,"RTCIceConnectionStateCount")
D.Or=new B.nz(5,"RTCIceConnectionStateFailed")
D.aMO=new B.nz(6,"RTCIceConnectionStateDisconnected")
D.Os=new B.nz(7,"RTCIceConnectionStateClosed")
D.Ot=new B.T_(0,"RTCIceGatheringStateNew")
D.aMP=new B.T_(1,"RTCIceGatheringStateGathering")
D.aMQ=new B.T_(2,"RTCIceGatheringStateComplete")
D.uT=new B.xs(0,"RTCPeerConnectionStateClosed")
D.Ou=new B.xs(1,"RTCPeerConnectionStateFailed")
D.Ov=new B.xs(2,"RTCPeerConnectionStateDisconnected")
D.Ow=new B.xs(3,"RTCPeerConnectionStateNew")
D.Ox=new B.xs(4,"RTCPeerConnectionStateConnecting")
D.Oy=new B.xs(5,"RTCPeerConnectionStateConnected")
D.Oz=new B.xt(0,"veryLow")
D.uU=new B.xt(1,"low")
D.OA=new B.xt(2,"medium")
D.OB=new B.xt(3,"high")
D.aMR=new B.xu(0,"RTCSignalingStateStable")
D.aMS=new B.xu(1,"RTCSignalingStateHaveLocalOffer")
D.aMT=new B.xu(2,"RTCSignalingStateHaveRemoteOffer")
D.aMU=new B.xu(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aMV=new B.xu(4,"RTCSignalingStateHaveRemotePrAnswer")
D.OC=new B.xu(5,"RTCSignalingStateClosed")
D.aMW=new B.T4(0,0,0)
D.uV=new B.abR(0,"RTCVideoViewObjectFitContain")
D.OD=new B.abR(1,"RTCVideoViewObjectFitCover")
D.we=new A.z(!0,C.aA,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aUs=new A.z(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.c0A=null
$.c9P=!1
$.c7W=1
$.cFl=A.T(["very-low",D.Oz,"low",D.uU,"medium",D.OA,"high",D.OB],y.N,A.ax("xt"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cJc","avc",()=>new B.aTc())
x($,"cHd","c1J",()=>C.c.q(A.au(A.au(A.au(A.c1n(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cOj","cit",()=>A.T([D.Oz,"very-low",D.uU,"low",D.OA,"medium",D.OB,"high"],A.ax("xt"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"J8jHdFRbCyRY5XzAcdeaSHGgSaQ=");