((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={G6:function G6(){},Ul:function Ul(d){this.$ti=d},aYo:function aYo(d){this.a=d},aYp:function aYp(d,e){this.a=d
this.b=e},
cbk(d){var x
B.bTa()
if(d.length===0)return
x=A.bS(new B.bTP(d))
self.window.addEventListener("beforeunload",x)
$.c_y=new B.bTO(x)},
bTa(){var x=$.c_y
if(x!=null)x.$0()
$.c_y=null},
bTP:function bTP(d){this.a=d},
bTO:function bTO(d){this.a=d},
aws(d){var x,w,v=new B.awt(),u=J.O(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.az(u.h(d,"appele_id"))
A.az(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.awr(t,x,w)},
bZa(d){var x,w,v,u=J.O(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.k3(t,y.N,y.z):C.aL
if(u.h(d,"cree_le")!=null)A.bU(J.m(u.h(d,"cree_le")))
return new B.J1(s,x,w,v)},
cj_(d){var x,w,v,u,t,s,r=J.O(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a0R
x=A.a([],y.t)
for(r=J.ac(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.k3(s,u,t))}return new B.a5M(x)},
cc9(d){var x=J.O(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nL(v)
if(!x.m(v,"offer")&&!x.m(v,"answer"))return null
return new A.anW(w,v)},
cxf(d){var x,w,v=J.O(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.ao_(u,A.jr(w)?w:null,v)},
awr:function awr(d,e,f){this.a=d
this.c=e
this.w=f},
awt:function awt(){},
J1:function J1(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5M:function a5M(d){this.a=d},
atY(d){return B.cya(d)},
cya(d){var x=0,w=A.k(y.y),v
var $async$atY=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$atY,w)},
c3U(d,e,f,g,h,i,j,k,l,m){return new B.vI(f,m,h,l,i,d,j,k,e,g,null)},
c8y(d,e,f,g,h,i,j,k,l,m,n){return new B.ahQ(e,g,f,d,n,k,j,i,h,l,m,null)},
cal(d,e){var x=null
return new A.N(C.mJ,A.d(d.toUpperCase(),x,2,C.V,x,x,A.U(x,x,C.i,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.H,x,x,!0,x,1.2,x,x,x,x,x,x),C.ab,x,x),x)},
vI:function vI(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
XB:function XB(d,e){var _=this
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
b9x:function b9x(d){this.a=d},
b9w:function b9w(){},
b9j:function b9j(d){this.a=d},
b9k:function b9k(d){this.a=d},
b9i:function b9i(d){this.a=d},
b9l:function b9l(d){this.a=d},
b9m:function b9m(){},
b9n:function b9n(d){this.a=d},
b9h:function b9h(d,e){this.a=d
this.b=e},
b9o:function b9o(){},
b9p:function b9p(d){this.a=d},
b8X:function b8X(d){this.a=d},
b9_:function b9_(d){this.a=d},
b90:function b90(d){this.a=d},
b91:function b91(d){this.a=d},
b8Z:function b8Z(d){this.a=d},
b92:function b92(d){this.a=d},
b93:function b93(d){this.a=d},
b94:function b94(d){this.a=d},
b8Y:function b8Y(d,e){this.a=d
this.b=e},
b95:function b95(){},
b96:function b96(d){this.a=d},
b9r:function b9r(d){this.a=d},
b9s:function b9s(d){this.a=d},
b9t:function b9t(d){this.a=d},
b9u:function b9u(d){this.a=d},
b9g:function b9g(d){this.a=d},
b9d:function b9d(d,e){this.a=d
this.b=e},
b9e:function b9e(d){this.a=d},
b9f:function b9f(d){this.a=d},
b9q:function b9q(){},
b8T:function b8T(d,e){this.a=d
this.b=e},
b8R:function b8R(d,e){this.a=d
this.b=e},
b8S:function b8S(d,e){this.a=d
this.b=e},
b8W:function b8W(d){this.a=d},
b8Q:function b8Q(d){this.a=d},
b8O:function b8O(d){this.a=d},
b8P:function b8P(d,e){this.a=d
this.b=e},
b8U:function b8U(){},
b8V:function b8V(){},
b98:function b98(d){this.a=d},
b99:function b99(d){this.a=d},
b9a:function b9a(d){this.a=d},
b9b:function b9b(d){this.a=d},
b97:function b97(d){this.a=d},
b9c:function b9c(d){this.a=d},
b9v:function b9v(d){this.a=d},
ahQ:function ahQ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Wx:function Wx(d,e){this.c=d
this.a=e},
y6:function y6(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Lg:function Lg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amF:function amF(d,e){var _=this
_.d=$
_.dP$=d
_.b9$=e
_.c=_.a=null},
bGW:function bGW(d,e){this.a=d
this.b=e},
a2I:function a2I(){},
cAZ(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ac(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.bo(j,"video/"))m=C.c.c3(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bl(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.bl(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.bl(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bl(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.bl(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bl(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.bl(k.h(0,"jitter"))
if(r==null)r=d
i=A.bl(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bl(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.bl(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.q(k.h(0,"state"),"succeeded")){i=A.bl(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bl(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.bl(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.S(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cbt(d){var x=new B.bUe(),w=J.O(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aF(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bUe:function bUe(){},
aXg:function aXg(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aXi:function aXi(d){this.a=d},
aXj:function aXj(d){this.a=d},
aXk:function aXk(d){this.a=d},
aXh:function aXh(d){this.a=d},
a5s:function a5s(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
azF:function azF(d){this.a=d},
azG:function azG(d){this.a=d},
cbJ(d){var x=y.U,w=A.E(new A.an(A.a(d.split(" "),y.s),new B.bUT(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gS(w),0).toUpperCase()
return(J.p(C.b.gS(w),0)+J.p(C.b.gaG(w),0)).toUpperCase()},
bUT:function bUT(){},
a99:function a99(){this.a=null},
aS8:function aS8(){},
ot:function ot(d,e){this.e=d
this.b=e},
aNw:function aNw(d){this.a=d},
aNx:function aNx(d){this.a=d},
bYq(d){var x=new B.a9J(d)
x.aGE(d)
return x},
a9J:function a9J(d){this.d=d
this.c=null},
aNt:function aNt(d){this.a=d},
aNu:function aNu(d){this.a=d},
aNv:function aNv(d){this.a=d},
Qz:function Qz(){},
aNi:function aNi(){},
aNj:function aNj(){},
aNk:function aNk(d){this.a=d},
aNh:function aNh(d){this.a=d},
cog(d,e){var x=y.N
x=new B.abH(d,e,A.A(x,y.E),A.A(x,y.z))
x.aGO(d,e)
return x},
abH:function abH(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aSa:function aSa(d){this.a=d},
aSb:function aSb(d){this.a=d},
aSc:function aSc(d){this.a=d},
aSd:function aSd(d){this.a=d},
aSe:function aSe(d){this.a=d},
aSf:function aSf(d){this.a=d},
aSg:function aSg(d){this.a=d},
aSh:function aSh(d){this.a=d},
aS9:function aS9(d){this.a=d},
aSi:function aSi(d){this.a=d},
coj(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d4(x,A.a1(x).i("d4<1,ay>"))
x=J.cZ(x,new B.aSm(),y.W)
return A.E(x,!0,x.$ti.i("aB.E"))},
coi(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aI(x,new B.aSl(w))
return w},
coh(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aI(x,new B.aSk(w))
return w},
aSm:function aSm(){},
aSl:function aSl(d){this.a=d},
aSk:function aSk(d){this.a=d},
abJ:function abJ(d){this.a=d},
aSn:function aSn(){},
bZ0:function bZ0(d){this.a=d},
czq(){return C.b.m4(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bV0())!==-1},
bV0:function bV0(){},
c6x(){var x=A.a([],y.d),w=$.c6y
$.c6y=w+1
return new B.SJ(w,x,D.ayo,$.a9())},
SJ:function SJ(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aSt:function aSt(d){this.a=d},
aSp:function aSp(d){this.a=d},
aSq:function aSq(d){this.a=d},
aSr:function aSr(d){this.a=d},
aSs:function aSs(){},
bZ1(d,e,f){return new B.SL(d,f,e,null)},
SL:function SL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
SM:function SM(){this.c=this.a=null},
aSu:function aSu(){},
aSw:function aSw(d){this.a=d},
aSv:function aSv(d){this.a=d},
c4x(d,e,f,g){var x,w={}
w.a=d
x=new B.a7Q(g.i("a7Q<0>"))
x.aGm(e,f,w,g)
return x},
a7Q:function a7Q(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGL:function aGL(d,e){this.a=d
this.b=e},
aGK:function aGK(d){this.a=d},
Yi:function Yi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bcR:function bcR(){},
aeb:function aeb(d){this.b=this.a=$
this.$ti=d},
aec:function aec(){},
bXb(d,e){return B.ci3(d,e)},
ci3(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bXb=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.Yv("ws")&&!d.Yv("wss"))throw A.l(A.fC(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.z8(r,A.iz(null,null,null,!1,y.D))
u=new A.aC($.aI,y.cF)
p=new A.be(u,y.V)
if(J.q(r.readyState,1))p.d3(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hH(new B.JX("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pc(r,"open",!1,y.C).gS(0).bl(0,new B.ayA(p,q),y.H)
t=y.C
s=y.H
new A.pc(r,"error",!1,t).gS(0).bl(0,new B.ayB(p,q),s)
A.hu(r,"message",new B.ayC(q),!1,y.m)
new A.pc(r,"close",!1,t).gS(0).bl(0,new B.ayD(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bXb,w)},
z8:function z8(d,e){this.a=d
this.b=e},
ayA:function ayA(d,e){this.a=d
this.b=e},
ayB:function ayB(d,e){this.a=d
this.b=e},
ayC:function ayC(d){this.a=d},
ayD:function ayD(d,e){this.a=d
this.b=e},
bZE(){return new B.JW("Connection Closed")},
ug:function ug(){},
Js:function Js(d){this.a=d},
F5:function F5(d){this.a=d},
Fw:function Fw(d,e){this.a=d
this.b=e},
JX:function JX(d){this.a=d},
JW:function JW(d){this.a=d},
chs(d){var x=null,w=$.aI,v=new B.aeb(y.Z),u=y.X,t=A.iz(x,x,x,!0,u),s=A.iz(x,x,x,!0,u)
v.a=B.c4x(new A.d1(s,A.v(s).i("d1<1>")),new A.LL(t),!0,u)
v.b=B.c4x(new A.d1(t,A.v(t).i("d1<1>")),new A.LL(s),!1,u)
v=new B.av4(new A.be(new A.aC(w,y.d4),y.w),v)
v.aG6(d)
return v},
av4:function av4(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
av8:function av8(d){this.a=d},
av5:function av5(d){this.a=d},
av6:function av6(d){this.a=d},
av7:function av7(d,e){this.a=d
this.b=e},
av9:function av9(d){this.a=d},
arV:function arV(d,e){this.b=d
this.a=e},
afL:function afL(d){this.a=d},
cz1(d){switch(d){case"new":return D.ayb
case"checking":return D.ayc
case"connected":return D.aye
case"completed":return D.ayd
case"failed":return D.Om
case"disconnected":return D.ayg
case"closed":return D.On
case"count":return D.ayf}return D.On},
cz2(d){switch(d){case"new":return D.Oo
case"gathering":return D.ayh
case"complete":return D.ayi}return D.Oo},
cBd(d){switch(d){case"stable":return D.ayj
case"have-local-offer":return D.ayk
case"have-local-pranswer":return D.aym
case"have-remote-offer":return D.ayl
case"have-remote-pranswer":return D.ayn
case"closed":return D.Ox}return D.Ox},
cAN(d){switch(d){case"new":return D.Or
case"connecting":return D.Os
case"connected":return D.Ot
case"closed":return D.uG
case"disconnected":return D.Oq
case"failed":return D.Op}return D.uG},
ccx(d){if(d==null)return null
return $.cBB.h(0,d)},
x9:function x9(d,e){this.a=d
this.b=e},
SF:function SF(d,e){this.a=d
this.b=e},
x7:function x7(d,e){this.a=d
this.b=e},
nh:function nh(d,e){this.a=d
this.b=e},
abK:function abK(d,e){this.a=d
this.b=e},
x8:function x8(d,e){this.a=d
this.b=e},
aS7:function aS7(){},
QA:function QA(){},
Hn:function Hn(){},
aNg:function aNg(){},
Ih:function Ih(d,e,f){this.a=d
this.b=e
this.c=f},
SG:function SG(){},
bZ_:function bZ_(){},
abI:function abI(){},
Ii:function Ii(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ig:function Ig(){},
aSj:function aSj(d){this.d=d},
SH:function SH(){},
aSo:function aSo(){},
Cc:function Cc(d,e){this.a=d
this.b=e},
UK:function UK(d,e){this.b=d
this.d=e},
SI:function SI(d,e){this.b=d
this.c=e},
SK:function SK(d,e,f){this.a=d
this.b=e
this.c=f},
c_R(){var x=0,w=A.k(y.H),v
var $async$c_R=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c_R,w)},
bY4(d){var x=0,w=A.k(y.y)
var $async$bY4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bY4,w)},
aa1(d){var x=0,w=A.k(y.H),v
var $async$aa1=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b1O("enableSpeakerphone",A.S(["enable",d],y.N,v),v,v),$async$aa1)
case 2:return A.i(null,w)}})
return A.j($async$aa1,w)},
aPj(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aPj=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.k3(y.f.a(A.Es(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.V4(0,u),$async$aPj)
case 5:case 4:v=A.dr(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aPj,w)},
b1O(d,e,f,g){return B.crJ(d,e,f,g,f.i("0?"))},
crJ(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b1O=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b1N(),$async$b1O)
case 3:v=D.JV.cc(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b1O,w)},
b1N(){var x=0,w=A.k(y.H),v,u
var $async$b1N=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c8n?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.JV.cc("initialize",A.S(["options",A.A(v,u)],v,u),!1,y.H),$async$b1N)
case 4:$.c8n=!0
case 3:return A.i(null,w)}})
return A.j($async$b1N,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.G6.prototype={
E(d,e){this.a.E(0,e)},
dT(d,e){this.a.dT(d,e)},
aA(d){return this.a.aA(0)},
$iee:1}
B.Ul.prototype={
kF(d){var x=A.cA("subscription"),w=A.iz(new B.aYo(x),null,null,!0,this.$ti.y[1])
x.b=d.i2(new B.aYp(this,w),w.gq0(w),w.grA())
return new A.d1(w,A.v(w).i("d1<1>"))}}
B.awr.prototype={}
B.J1.prototype={}
B.a5M.prototype={}
B.vI.prototype={
O(){return new B.XB(A.b7(y.N),C.U)}}
B.XB.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aXg(B.c6x(),B.c6x())
o.d!==$&&A.aV()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a5s(new A.dn(n,n,y.g),new A.dn(n,n,y.n))
o.e!==$&&A.aV()
o.e=v
x.ch=new B.b9x(o)
o.fx=!0
u=new B.a99()
o.fr!==$&&A.aV()
o.fr=u
t=w.x
if(t!=null){s=$.jv()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jv()
s=o.r
r=w.e
p=w.d
t.biw(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.TM()
return}if(x.f)u.t9("assets/audio/tonalite-appel.wav")
o.r7()},
l(){var x=this,w=x.cx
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
w===$&&A.e()
w.e0()
if(x.fx)w.hf()
w=$.jv()
if(!(w.r&&w.a===x.r&&!x.y)){B.bTa()
w=x.d
w===$&&A.e()
w.hf()
w=x.e
w===$&&A.e()
w.Lu()}x.a6()},
TM(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$TM=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aj()
s.w=o.gyZ()
o=$.jv()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aW(o,0,!1).eJ(n)}B.cbk(s.r)
u=4
s.a.toString
o=$.aj()
x=7
return A.c(o.bh("/messagerie/appels/"+s.r+"/signaux"),$async$TM)
case 7:r=e
for(o=J.ac(r),n=s.f;o.t();){q=o.gH(o)
p=B.bZa(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lT(A.b("Appel termin\xe9"))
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
n===$&&A.e()
n.f=new B.b9j(s)
n.r=new B.b9k(s)
n.w=new B.b9l(s)
s.z=!0
if(o)s.p(new B.b9m())
s.db=A.iX(C.cq,new B.b9n(s))
o=s.e
o===$&&A.e()
n=o.r
s.dx=new A.cf(n,A.v(n).i("cf<1>")).dh(s.gaon())
o=o.w
s.dy=new A.cf(o,A.v(o).i("cf<1>")).dh(new B.b9o())
s.cx=A.iX(C.eQ,new B.b9p(s))
s.wS()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TM,w)},
aOc(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.da(C.dQ,new B.b8X(this))},
r7(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$r7=A.f(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$r7)
case 10:r=a0
j=s.r=B.aws(r).a
x=8
break
case 9:i=$.aj()
x=11
return A.c(i.Du(j.c),$async$r7)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jv()
i.bif(j)
B.cbk(s.r)
if(s.a.f)i.Wp()
q=B.aws(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lT(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aj()
s.w=j.gyZ()
f="ice"
s.a.toString
j=$.aj()
p=j.Xh()
o=s.I3()
x=12
return A.c(p,$async$r7)
case 12:n=a0
m=B.cj_(n)
x=15
return A.c(o,$async$r7)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b9_(s))
x=16
return A.c(A.iR(C.k7,null,y.z),$async$r7)
case 16:if(s.c==null){x=1
break}s.lT(null)
x=1
break
case 14:s.aOc()
f="webrtc"
j=s.d
j===$&&A.e()
h=s.a.d==="video"||s.at
x=17
return A.c(j.vK(A.S(["iceServers",m.a],y.N,y.z),h),$async$r7)
case 17:j.f=new B.b90(s)
j.r=new B.b91(s)
j.w=new B.b92(s)
if(s.c==null){x=1
break}s.p(new B.b93(s))
i.bp7()
s.db=A.iX(C.cq,new B.b94(s))
j=s.e
j===$&&A.e()
i=j.r
s.dx=new A.cf(i,A.v(i).i("cf<1>")).dh(s.gaon())
i=j.w
s.dy=new A.cf(i,A.v(i).i("cf<1>")).dh(new B.b95())
s.a.toString
i=$.aj()
l=i.b
if(l!=null&&J.ax(l)!==0){s.a.toString
$.aj()
j.VU(C.c.pd("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.iX(C.eQ,new B.b96(s))
s.wS()
u=2
x=6
break
case 4:u=3
e=t
k=A.a8(e)
if(s.c==null){x=1
break}A.pp().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.ayH(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ck?k.a:s.aYX(f)
j.A(y.q).f.I(A.K(null,null,null,null,null,C.h,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lT(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$r7,w)},
aYX(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
I3(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$I3=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a1R(),$async$I3)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.Eh(s.a.d==="video"||s.at),$async$I3)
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
return A.j($async$I3,w)},
a1R(){var x=0,w=A.k(y.y),v,u=this
var $async$a1R=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.atY(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a1R,w)},
wS(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wS=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aj()
x=7
return A.c(p.bh("/messagerie/appels/"+s.r+"/signaux"),$async$wS)
case 7:r=e
for(p=J.ac(r);p.t();){q=p.gH(p)
s.aoo(B.bZa(q))}u=2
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
return A.j($async$wS,w)},
aoo(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.IY(d)
break
case"reponse":if(!t.a.f)return
v=B.cc9(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.V3(A.S(["sdp",v.a,"type",v.b],y.N,y.z)).bl(0,new B.b9r(t),y.a).hp(new B.b9s(t))
break
case"candidat_ice":u=B.cxf(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.UY(A.S(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.e()
x.CZ().bl(0,new B.b9t(t),y.a).hp(new B.b9u(t))
break
case"refuse":t.lT(A.b("Appel refus\xe9"))
break
case"annule":t.lT(A.b("Appel annul\xe9"))
break
case"termine":t.lT(A.b("Appel termin\xe9"))
break}},
IY(d){return this.b5w(d)},
b5w(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IY=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.cc9(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.e()
x=5
return A.c(q.rB(),$async$IY)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b9g(s))
$.jv().auf("video")}case 4:u=7
q=s.d
q===$&&A.e()
x=10
return A.c(q.D_(A.S(["sdp",o.a,"type",o.b],y.N,y.z)),$async$IY)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.Th()
s.a2U("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lT(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IY,w)},
Th(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Th=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.e()
t.e0()
u.p(new B.b9d(u,!1))
t=$.jv()
t.brj()
s=u.Q
t.a9W(u.as,s)
B.c_R()
case 1:return A.i(v,w)}})
return A.j($async$Th,w)},
wM(d,e,f){return this.aPP(d,e,f)},
a2U(d,e){return this.wM(d,e,!0)},
aPP(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wM=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aj()
x=6
return A.c(s.ash(t.r,e,d),$async$wM)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lT(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wM,w)},
IN(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$IN=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.X(0)
r=s.fr
r===$&&A.e()
r.e0()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aj()
x=9
return A.c(q.LU(r,"termine"),$async$IN)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bTa()
$.jv().Og()
r=s.c
if(r!=null)A.Q(r,!1).bX()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IN,w)},
am5(){var x=this
if(!x.x||x.y)return
$.jv().bsM()
x.p(new B.b9e(x))
$.aU.aR$.push(new B.b9f(x))},
lT(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.X(0)
x=v.fr
x===$&&A.e()
x.e0()
x=v.r
if(x.length!==0){v.a.toString
w=$.aj()
w.LU(x,"termine").hp(new B.b9q())}if(d!=null&&v.c!=null)v.c.A(y.q).f.I(A.K(u,u,u,u,u,C.h,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bTa()
$.jv().Og()
x=v.c
if(x!=null)A.Q(x,!1).bX()},
Qo(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Qo=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a0V(u),$async$Qo)
case 2:if(v.c!=null)v.p(new B.b8T(v,u))
$.jv().a9W(v.as,u)
return A.i(null,w)}})
return A.j($async$Qo,w)},
Qn(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Qn=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Qh(!v.as),$async$Qn)
case 2:u=$.jv()
t=v.Q
u.a9W(v.as,t)
return A.i(null,w)}})
return A.j($async$Qn,w)},
Qh(d){return this.aIt(d)},
aIt(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Qh=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Fr(d),$async$Qh)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a8(o)
A.pp().$1("Appel : haut-parleur impossible : "+A.ayH(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b8R(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Qh,w)},
Ql(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Ql=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.e()
x=2
return A.c(t.a0R(u),$async$Ql)
case 2:if(v.c!=null)v.p(new B.b8S(v,u))
$.jv().bpi(u)
return A.i(null,w)}})
return A.j($async$Ql,w)},
Gd(){var x=0,w=A.k(y.H),v=this,u
var $async$Gd=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Va(),$async$Gd)
case 2:return A.i(null,w)}})
return A.j($async$Gd,w)},
anF(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jv()
if(w.x){u=A.b(v)
x=C.d.az(w.CW.a,1e6)
return u+" "+(C.c.bI(C.d.k(C.d.az(x,60)),2,"0")+":"+C.c.bI(C.d.k(C.d.ag(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Qp(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Qp=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.A(y.q).f.I(A.K(null,null,null,null,null,C.h,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.K4(),$async$Qp)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.I(A.K(null,null,null,null,null,C.h,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b8W(u))
$.jv().auf("video")
u.a2U("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Qp,w)},
FW(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$FW=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.PM(),$async$FW)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bY(s)?A.b("Statistiques indisponibles pour cet appel."):B.cbt(s)
t=u.c
t.toString
x=4
return A.c(A.by(null,null,!0,null,new B.b8Q(r),t,null,!0,y.H),$async$FW)
case 4:case 1:return A.i(v,w)}})
return A.j($async$FW,w)},
Gg(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Gg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Cr(),$async$Gg)
case 5:if(u.c!=null)u.p(new B.b8U())
x=1
break
case 4:x=6
return A.c(t.z5(),$async$Gg)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.A(y.q).f.I(A.K(null,null,null,null,null,C.h,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b8V())
case 1:return A.i(v,w)}})
return A.j($async$Gg,w)},
b0H(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b1(!1,u,u,u,!0,u,u,!0,!1,D.a9g,u,new B.b98(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.e5,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.b_(x?D.a6r:D.a6m,C.i,u,u)
t.push(A.b1(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b99(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e5,u,u,u),u,u))}if(v.x){t.push(A.b1(!1,u,u,u,!0,u,u,!0,!1,D.a9d,u,new B.b9a(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.e5,u,u,u),u,u))
t.push(A.b1(!1,u,u,u,!0,u,u,!0,!1,D.a92,u,new B.b9b(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.e5,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e9(D.qp,new B.b9c(t),x,!1,u,y.H)},
u(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qP(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ef(p,B.bZ1(o.e,!1,D.Oy),C.q,!1,p,q.gaeW(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aT)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.bC(A.H(A.a([new B.Lg(x,v,u,56,p),C.T,B.cal(x,22),C.u,A.d(q.anF(),p,p,p,p,p,D.w2,p,p,p)],y.p),C.m,C.f,C.G),p,p)}o=A.a([A.ab7(0,x),A.fV(p,A.o0(A.V(12),B.bZ1(o.d,!0,D.Oy),C.aS),160,p,p,16,16,110),A.fV(p,new A.at(36,36,A.aM(!1,D.a9f,C.j,p,C.p,p,p,p,p,q.gaeW(),p,A.cO(C.a0O,p,p,p,p,C.N,C.cR,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fV(p,new B.Wx(q.gam4(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fV(24,B.c8y(q.ay,!0,v,x,q.gaeZ(),q.gaeV(),q.gaeX(),q.gaeY(),q.gakR(),q.galJ(),!0),p,p,0,0,p,p))
o=A.eA(C.bw,o,C.h,C.bn,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fV(p,A.to(B.bZ1(o.e,!1,D.uI),0),1,p,0,p,0,1))
if(q.x)v.push(A.fV(p,new B.Wx(q.gam4(),p),p,p,16,p,16,p))
o=B.cal(q.a.e,24)
u=A.d(q.anF(),p,p,p,p,p,D.w2,C.ab,p,p)
t=q.a
s=t.e
t=t.r
t=A.ak(A.bC(new B.Lg(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.H(A.a([C.T,o,C.u,new A.N(C.mJ,u,p),t,B.c8y(q.ay,!1,r,s,q.gaeZ(),q.gaeV(),q.gaeX(),q.gaeY(),q.gakR(),q.galJ(),q.x),C.T],x),C.m,C.f,C.k))
v=A.eA(C.bw,v,C.h,C.bn,p)
o=v}return A.aRn(w,A.dF(p,C.l,A.f1(!0,o,C.N,!0),p,p,p),new B.b9v(q),y.K)}}
B.ahQ.prototype={
u(d){var x,w,v=this,u=null,t=A.V(28),s=A.ak(new B.y6(C.rE,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.a6t:D.a6u,q=A.b("Appel vid\xe9o")
r=A.ak(new B.y6(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a6f:D.a6e
w=y.p
q=A.aa(A.a([s,r,A.ak(new B.y6(x,q,A.b("Muet"),v.w,u,u),1)],w),C.m,C.f,C.k,u)
x=A.b("Plus")
return A.a2(u,A.H(A.a([q,C.T,A.aa(A.a([A.ak(new B.y6(C.Be,!1,x,v.r?v.Q:u,u,u),1),A.ak(new B.y6(D.B8,!1,A.b("Terminer"),v.as,C.eN,u),1),D.a4T],w),C.m,C.f,C.k,u)],w),C.m,C.f,C.G),C.j,u,u,new A.ae(D.qp,u,u,t,u,u,C.y),u,u,u,C.Ao,D.a4x,u,u,u)}}
B.Wx.prototype={
u(d){var x=null
return A.H(A.a([new A.at(48,48,A.aM(!1,D.a91,C.j,x,C.p,x,x,x,x,this.c,x,A.cO(C.mg,x,x,x,x,C.N,C.cR,x)),x),C.a8,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Qw,x,x,x)],y.p),C.m,C.f,C.G)}}
B.y6.prototype={
u(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.i:C.mg
if(!r)x=C.i
else x=u.d?C.l:C.i
r=u.f
w=r==null?0.4:1
v=A.cO(s,t,t,t,t,C.N,C.cR,t)
return A.to(A.H(A.a([new A.at(72,72,A.aM(!1,A.b_(u.c,x,t,30),C.j,t,C.p,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.aGg,C.ab,t,t)],y.p),C.m,C.f,C.G),w)}}
B.Lg.prototype={
O(){return new B.amF(null,null)}}
B.amF.prototype={
V(){var x,w=this
w.Z()
x=A.c4(null,A.cD(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.O_(0,!0)
w.d!==$&&A.aV()
w.d=x},
aU(d){var x,w
this.b6(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cD(0,0,x?1100:2400,0)
w.O_(0,!0)}},
l(){var x=this.d
x===$&&A.e()
x.l()
this.aFj()},
u(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.lJ(v,x,v,t):A.lJ(C.t,v,A.d(B.cbJ(u.c),v,v,v,v,v,A.U(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.H,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.at(r,r,A.hT(q,new B.bGW(w,s),u),v)}}
B.a2I.prototype={
l(){var x=this,w=x.b9$
if(w!=null)w.P(0,x.geG())
x.b9$=null
x.a6()},
bJ(){this.cz()
this.ck()
this.eH()}}
B.aXg.prototype={
Eh(d){return this.br0(d)},
br0(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$Eh=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jn(0),$async$Eh)
case 3:$.auv()
s=y.N
r=A.S(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.S(["facingMode","user","width",A.S(["ideal",640],s,q),"height",A.S(["ideal",480],s,q),"frameRate",A.S(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.c(new B.Qz().zE(0,A.S(["audio",r,"video",q],s,y.z)),$async$Eh)
case 4:p=f
u.b=p
t.szQ(0,p)
case 1:return A.i(v,w)}})
return A.j($async$Eh,w)},
vK(d,e){return this.brO(d,e)},
brO(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vK=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jn(0),$async$vK)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.Eh(e),$async$vK)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.auv().a7P(d,A.A(y.N,y.z)),$async$vK)
case 6:t=v.a=g
s=u.Ff(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.UV(0,p,u),$async$vK)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.I)(s),++q
x=7
break
case 9:x=11
return A.c(v.Bu(),$async$vK)
case 11:t.e=new B.aXi(v)
t.Q=new B.aXj(v)
t.d=new B.aXk(v)
return A.i(null,w)}})
return A.j($async$vK,w)},
aO2(d){var x,w,v,u=this
u.c=d
x=d.qP(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szQ(0,d)
u.G7()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szQ(0,d)
v=u.r
if(v!=null)v.$0()}}},
G7(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$G7=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.OV(0)
if(m==null)m=C.Z
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aPj(n,s),$async$G7)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a8(l)
A.pp().$1("Appel : volume distant impossible : "+A.ayH(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.I)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$G7,w)},
Bu(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Bu=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.S(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.coj(o)
m=B.coi(o)
B.coh(o)
r=new B.aSj(m)
q=r.d
if(q==null||J.ax(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Fv(r),$async$Bu)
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
return A.j($async$Bu,w)},
CZ(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$CZ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.am("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.W4(0),$async$CZ)
case 3:t=e
x=4
return A.c(s.Ft(0,t),$async$CZ)
case 4:v=A.S(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$CZ,w)},
D_(d){return this.bhD(d)},
bhD(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$D_=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.am("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Fw(0,new B.Cc(d.h(0,"sdp"),d.h(0,"type"))),$async$D_)
case 3:x=4
return A.c(s.W1(0),$async$D_)
case 4:t=f
x=5
return A.c(s.Ft(0,t),$async$D_)
case 5:v=A.S(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$D_,w)},
V3(d){return this.bdq(d)},
bdq(d){var x=0,w=A.k(y.H),v=this,u
var $async$V3=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.am("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Fw(0,new B.Cc(d.h(0,"sdp"),d.h(0,"type"))),$async$V3)
case 2:return A.i(null,w)}})
return A.j($async$V3,w)},
UY(d){return this.bd7(d)},
bd7(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$UY=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.UQ(new B.Ih(A.az(d.h(0,"candidate")),A.az(d.h(0,"sdpMid")),A.eD(d.h(0,"sdpMLineIndex")))),$async$UY)
case 3:case 1:return A.i(v,w)}})
return A.j($async$UY,w)},
a0V(d){return this.azD(d)},
azD(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a0V=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.OV(0)
if(r==null)r=C.Z
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.I)(r),++s)r[s].sle(0,t)
return A.i(null,w)}})
return A.j($async$a0V,w)},
Fr(d){return this.azs(d)},
azs(d){var x=0,w=A.k(y.H),v=this
var $async$Fr=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aa1(d),$async$Fr)
case 2:v.CW=d
x=3
return A.c(v.G7(),$async$Fr)
case 3:return A.i(null,w)}})
return A.j($async$Fr,w)},
a0R(d){return this.azk(d)},
azk(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$a0R=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qP(0)
if(s==null)s=C.Z
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.I)(s),++t)s[t].sle(0,d)
return A.i(null,w)}})
return A.j($async$a0R,w)},
Va(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Va=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qP(0)
if(s==null)s=D.E4
if(s.length===0){x=1
break}x=3
return A.c(B.bY4(C.b.gS(s)),$async$Va)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Va,w)},
rB(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rB=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qP(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.auv()
m=y.N
l=y.S
x=7
return A.c(new B.Qz().zE(0,A.S(["audio",!1,"video",A.S(["facingMode","user","width",A.S(["ideal",640],m,l),"height",A.S(["ideal",480],m,l),"frameRate",A.S(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rB)
case 7:r=a2
q=J.c1U(r)
if(J.ax(q)===0){v=!1
x=1
break}p=J.fA(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dr(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cS(m,y.H),$async$rB)
case 8:s.d.szQ(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cgH(e,p,m),$async$rB)
case 9:o=a2
s.as=o
x=10
return A.c(s.Bu(),$async$rB)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.c1T(m)
if(m==null)m=C.Z
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3N(n)
if(!i.b(g)){f=new A.aC($.aI,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$rB)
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
return A.j($async$rB,w)},
K4(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$K4=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.rB(),$async$K4)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.CZ(),$async$K4)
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
return A.j($async$K4,w)},
z5(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$z5=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.c_()===C.aO){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.auv()
x=7
return A.c(new B.Qz().F4(A.S(["video",!0,"audio",!1],y.N,y.z)),$async$z5)
case 7:q=a3
p=J.c1U(q)
if(J.ax(p)===0){v=!1
x=1
break}o=J.fA(p)
l=s.b
k=l==null?null:l.qP(0)
n=k==null?D.E4:k
s.ax=J.ax(n)!==0?J.fA(n):null
x=8
return A.c(r.a_j(o),$async$z5)
case 8:s.at=q
s.ay=!0
s.d.szQ(0,q)
x=9
return A.c(s.Bu(),$async$z5)
case 9:o.c=new B.aXh(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.c1T(l)
if(l==null)l=C.Z
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3N(m)
if(!g.b(e)){d=new A.aC($.aI,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$z5)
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
return A.j($async$z5,w)},
Cr(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Cr=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a_j(q),$async$Cr)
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
o=o==null?null:o.Ff(0)
if(o==null)o=C.Z
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3N(p)
if(!k.b(i)){h=new A.aC($.aI,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Cr)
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
s.d.szQ(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Cr,w)},
PM(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$PM=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aL
x=1
break}u=4
x=7
return A.c(J.ch2(o),$async$PM)
case 7:r=e
q=B.cAZ(r,s.Q)
s.Q=q
A.pp().$1("Appel : statistiques : "+B.cbt(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aL
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$PM,w)},
hf(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hf=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Ff(0)
if(p==null)p=C.Z
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3N(r)
if(!m.b(k)){j=new A.aC($.aI,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hf)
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
return A.c(B.aa1(!1),$async$hf)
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
p=p==null?null:p.aA(0)
x=20
return A.c(y.x.b(p)?p:A.cS(p,y.H),$async$hf)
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
p=p==null?null:p.Ff(0)
if(p==null)p=C.Z
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3N(q)
if(!m.b(k)){j=new A.aC($.aI,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hf)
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
return A.c(s.d.l(),$async$hf)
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
return A.c(s.e.l(),$async$hf)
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
return A.j($async$hf,w)}}
B.a5s.prototype={
gbfM(){return this.b!=null&&!this.e},
VU(d,e){return this.bfN(d,e)},
bfN(d,e){var x=0,w=A.k(y.H),v=this
var $async$VU=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.G6(),$async$VU)
case 2:return A.i(null,w)}})
return A.j($async$VU,w)},
G6(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$G6=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.ax(r)===0){x=1
break}u=4
q=B.chs(B.bXb(A.cl(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$G6)
case 7:s.f=0
p=s.y
if(p!=null&&J.ax(p)!==0)try{o=y.N
q.gkl().a.E(0,C.ac.fh(A.S(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d1(o,A.v(o).i("d1<1>")).bH(s.gb4F(),!0,s.gb3_(),new B.azF(s))
u=2
x=6
break
case 4:u=3
m=t
s.a4P()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$G6,w)},
b4G(d){var x,w,v,u
try{x=C.ac.d6(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bZa(w))}catch(u){}},
a4P(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aiS[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.da(A.cD(0,0,0,x),new B.azG(w))},
Lu(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Lu=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cS(s,y.H),$async$Lu)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkl().aA(0)
x=7
return A.c(y._.b(s)?s:A.cS(s,y.z),$async$Lu)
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
return A.j($async$Lu,w)}}
B.a99.prototype={
t9(d){return this.boh(d)},
boh(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$t9=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a4k():r).aS(0),$async$t9)
case 6:r=t.a
r.toString
x=7
return A.c(r.w9(A.vd(A.cl("asset:///"+d,0,null),null,null),null,!0),$async$t9)
case 7:x=8
return A.c(t.a.j7(C.Jz),$async$t9)
case 8:x=9
return A.c(t.a.iu(1),$async$t9)
case 9:x=10
return A.c(t.a.e9(0),$async$t9)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a8(p)
A.pp().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$t9,w)},
e0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$e0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aS(0)
x=6
return A.c(y.x.b(s)?s:A.cS(s,y.H),$async$e0)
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
return A.j($async$e0,w)},
hf(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hf=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.cS(s,y.H),$async$hf)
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
return A.j($async$hf,w)}}
B.aS8.prototype={
a7P(d,e){return this.bhi(d,e)},
bhi(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a7P=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.S(["mandatory",A.A(r,r),"optional",A.a([A.S(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.ir(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bM(t)))
t=J.m(s)
v=B.cog(C.eI.gq5().c4(new A.f8(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a7P,w)}}
B.ot.prototype={
OV(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d4(w,A.a1(w).i("d4<1,ay>"))
J.fz(w,new B.aNw(x))
return x},
qP(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d4(w,A.a1(w).i("d4<1,ay>"))
J.fz(w,new B.aNx(x))
return x},
Ff(d){var x=A.E(this.OV(0),!0,y.G)
C.b.B(x,this.qP(0))
return x}}
B.a9J.prototype={
aGE(d){var x=this,w=x.d
w.addEventListener("ended",A.bS(new B.aNt(x)))
w.addEventListener("mute",A.bS(new B.aNu(x)))
w.addEventListener("unmute",A.bS(new B.aNv(x)))},
sle(d,e){this.d.enabled=e},
V4(d,e){return this.bdt(0,e)},
bdt(d,e){var x=0,w=A.k(y.H),v=this
var $async$V4=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dk(v.d.applyConstraints(y.m.a(A.bM(e))),y.X),$async$V4)
case 2:return A.i(null,w)}})
return A.j($async$V4,w)},
aS(d){var x=0,w=A.k(y.H),v=this
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aS,w)}}
B.Qz.prototype={
zE(d,e){return this.ayv(0,e)},
ayv(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zE=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.czq())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.fB(e.h(0,"video"),"facingMode")
e.cg(0,"video",new B.aNi())
e.cg(0,"audio",new B.aNj())}catch(a0){A.po("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eJ(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.A(y.N,y.z)
J.fz(s,new B.aNk(r))
J.fB(e.h(0,"audio"),"optional")
J.mw(e.h(0,"audio"),r)}}catch(a0){q=A.a8(a0)
p=A.bh(a0)
A.po("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bM(e)
x=10
return A.c(A.dk(o.getUserMedia(h.a(n)),h),$async$zE)
case 10:m=a2
v=new B.ot(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dk(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zE)
case 11:l=a2
v=new B.ot(l,"local")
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
return A.j($async$zE,w)},
F4(d){return this.axU(d)},
axU(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$F4=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bM(d)
n=y.m
x=10
return A.c(A.dk(s.getDisplayMedia(n.a(r)),n),$async$F4)
case 10:q=f
v=new B.ot(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bM(A.S(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dk(n.getUserMedia({video:m,audio:l}),y.m),$async$F4)
case 11:p=f
v=new B.ot(p,"local")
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
return A.j($async$F4,w)}}
B.abH.prototype={
aGO(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.bS(new B.aSa(x)))
w.addEventListener("icecandidate",A.bS(new B.aSb(x)))
w.addEventListener("iceconnectionstatechange",A.bS(new B.aSc(x)))
w.onicegatheringstatechange=A.bS(new B.aSd(x))
w.addEventListener("signalingstatechange",A.bS(new B.aSe(x)))
if(!$.c0C())w.addEventListener("connectionstatechange",A.bS(new B.aSf(x)))
w.addEventListener("negotiationneeded",A.bS(new B.aSg(x)))
w.addEventListener("track",A.bS(new B.aSh(x)))},
W4(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$W4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dk(s.createOffer(y.m.a(A.bM(A.A(y.N,y.z)))),y.A),$async$W4)
case 3:t=f
v=new B.Cc(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$W4,w)},
W1(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$W1=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dk(s.createAnswer(y.m.a(A.bM(A.A(y.N,y.z)))),y.A),$async$W1)
case 3:t=f
v=new B.Cc(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$W1,w)},
Ft(d,e){return this.azx(0,e)},
azx(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Ft=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dk(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Ft)
case 2:return A.i(null,w)}})
return A.j($async$Ft,w)},
Fw(d,e){return this.azO(0,e)},
azO(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Fw=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dk(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Fw)
case 2:return A.i(null,w)}})
return A.j($async$Fw,w)},
UQ(d){return this.bcG(d)},
bcG(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$UQ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dk(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$UQ)
case 2:return A.i(null,w)}})
return A.j($async$UQ,w)},
P7(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$P7=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dk(r.getStats(),y.m),$async$P7)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a35(new B.aSi(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$P7,w)},
aA(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$aA=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dr(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aA,w)},
UV(d,e,f){return this.bd2(0,e,f)},
bd2(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$UV=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.abJ(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$UV,w)}}
B.abJ.prototype={
a_j(d){return this.btf(d)},
btf(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a_j=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a8(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a_j,w)},
Fv(d){return this.azF(d)},
azF(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Fv=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a1(o).i("ad<1,ah<o,@>>")
n=A.bM(A.E(new A.ad(o,new B.aSn(),n),!0,n.i("aB.E")))
o=n==null?A.bM([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dk(p.setParameters(r),y.X),$async$Fv)
case 7:x=8
return A.c(A.dr(!0,y.y),$async$Fv)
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
return A.j($async$Fv,w)}}
B.bZ0.prototype={
aS(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a8(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aS,w)}}
B.SJ.prototype={
saus(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.DH()
if(x!=null)x.style.objectFit=e},
aow(){var x=this,w=x.DH(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.arp(u,x.z!=null,0,t))},
szQ(d,e){var x,w,v,u,t=this
if(e==null){x=t.DH()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qP(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ac(y.l.b(x)?x:new A.d4(x,A.a1(x).i("d4<1,ay>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.OV(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ac(y.l.b(x)?x:new A.d4(x,A.a1(x).i("d4<1,ay>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aPJ()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.DH()
if(u!=null){u.srcObject=t.x
x=t.DH()
x.toString
t.aeE(x)}t.sn(0,t.a.bgh(t.z!=null))},
aPJ(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
DH(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)t[r].X(0)
q=u.DH()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eF()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$l,w)},
jn(d){var x=0,w=A.k(y.H),v=this
var $async$jn=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Mq()
$.rc().vO("RTCVideoRenderer-"+v.Q,new B.aSt(v),!0)
return A.i(null,w)}})
return A.j($async$jn,w)},
aeE(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.SL.prototype={
O(){return new B.SM()}}
B.SM.prototype={
V(){var x,w,v=this
v.Z()
v.a.c.aa(0,v.gb_t())
x=v.a
w=x.c
w.as=x.e
w.saus(0,x.d===D.uI?"contain":"cover")},
b_u(){if(this.c!=null)this.p(new B.aSu())},
l(){if(this.c!=null)this.a6()},
aU(d){var x,w
this.b6(d)
A.da(A.cD(0,0,10,0),new B.aSw(this))
x=this.a
w=x.c
w.saus(0,x.d===D.uI?"contain":"cover")},
u(d){return new A.n_(new B.aSv(this),null)}}
B.a7Q.prototype={
aGm(d,e,f,g){var x=this,w=$.aI
x.a!==$&&A.aV()
x.a=new B.Yi(d,x,new A.be(new A.aC(w,y.c),y.u),e)
if(f.a.giE())f.a=new B.Ul(g.i("@<0>").aT(g).i("Ul<1,2>")).kF(f.a)
w=A.iz(null,new B.aGL(f,x),null,!0,g)
x.b!==$&&A.aV()
x.b=w},
akH(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.e()
w.aA(0)}}
B.Yi.prototype={
E(d,e){if(this.e)throw A.l(A.am("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dT(d,e){if(this.e)throw A.l(A.am("Cannot add event after closing."))
if(this.d)return
this.aSk(d,e)},
iQ(d){return this.dT(d,null)},
aSk(d,e){var x=this
if(x.w){x.a.a.dT(d,e)
return}x.c.jQ(d,e)
x.akI()
x.b.akH()
x.a.a.aA(0).hp(new B.bcR())},
aA(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.akH()
x.c.d3(0,x.a.a.aA(0))}return x.c.a},
akI(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dl(0)
return},
$iee:1}
B.aeb.prototype={}
B.aec.prototype={}
B.z8.prototype={
afY(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fw(d,e))
x.aA(0)},
act(d){var x
if((this.b.b&4)!==0)throw A.l(B.bZE())
x=A.bM(d)
x.toString
this.a.send(x)},
xZ(d,e,f){return this.bfq(0,e,f)},
bfq(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$xZ=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.bZE())
u.aA(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$xZ,w)},
$ibZD:1}
B.ug.prototype={}
B.Js.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Js&&e.a===this.a},
gF(d){return C.c.gF(this.a)}}
B.F5.prototype={
m(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.F5&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gF(d){return A.h1(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Fw.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Fw&&e.a===this.a&&e.b===this.b},
gF(d){return A.h1([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JX.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibI:1}
B.JW.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.av4.prototype={
gkl(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aJ()
v=w.w=new B.arV(w,x)}return v},
aG6(d){d.iq(0,new B.av8(this),new B.av9(this),y.a)}}
B.arV.prototype={
aA(d){var x=this.b
x.e=x.d=null
return this.aBw(0)}}
B.afL.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibI:1}
B.x9.prototype={
K(){return"RTCSignalingState."+this.b}}
B.SF.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.x7.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.nh.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.abK.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.x8.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aS7.prototype={}
B.QA.prototype={}
B.Hn.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aNg.prototype={}
B.Ih.prototype={}
B.SG.prototype={}
B.bZ_.prototype={}
B.abI.prototype={}
B.Ii.prototype={}
B.Ig.prototype={}
B.aSj.prototype={}
B.SH.prototype={}
B.aSo.prototype={}
B.Cc.prototype={}
B.UK.prototype={}
B.SI.prototype={}
B.SK.prototype={
arp(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.SK(x,w,v)},
bgh(d){return this.arp(null,d,null,null)},
k(d){var x=this
return A.a5(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["au<~>()","~()","~(J1)","bo(Ih)","bo(SI)","bo(nh)","~(@)","ot(@)","Ig(ay)","ah<o,@>(Ii)","bo(bZD)","~(ug)"])
B.aYo.prototype={
$0(){return J.cgK(this.a.be())},
$S:1}
B.aYp.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a8(v)
if(y.i.b(u)){x=u
w=A.bh(v)
this.b.dT(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bTP.prototype={
$1(d){var x,w,v,u=$.aj().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ac.fh(A.S(["type","termine","contenu",A.A(v,y.z)],v,y.K),null),keepalive:!0})},
$S:32}
B.bTO.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.awt.prototype={
$1(d){if(d==null)return null
return A.bU(J.m(d))},
$S:123}
B.b9x.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9w())},
$S:0}
B.b9w.prototype={
$0(){},
$S:0}
B.b9j.prototype={
$1(d){this.a.wM("candidat_ice",d,!1)},
$S:156}
B.b9k.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9i(x))},
$S:0}
B.b9i.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9l.prototype={
$0(){this.a.lT(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9m.prototype={
$0(){},
$S:0}
B.b9n.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9h(x,w))},
$S:35}
B.b9h.prototype={
$0(){return this.a.CW=new A.aW(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b9o.prototype={
$1(d){},
$S:220}
B.b9p.prototype={
$1(d){this.a.wS()},
$S:35}
B.b8X.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wM("annule",C.aL,!1)
x.lT(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.b9_.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b90.prototype={
$1(d){this.a.wM("candidat_ice",d,!1)},
$S:156}
B.b91.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8Z(x))},
$S:0}
B.b8Z.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b92.prototype={
$0(){this.a.lT(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b93.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b94.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8Y(x,w))},
$S:35}
B.b8Y.prototype={
$0(){return this.a.CW=new A.aW(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b95.prototype={
$1(d){},
$S:220}
B.b96.prototype={
$1(d){this.a.wS()},
$S:35}
B.b9r.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Th()},
$S:38}
B.b9s.prototype={
$1(d){this.a.lT(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:23}
B.b9t.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a2U("offre",d)},
$S:1084}
B.b9u.prototype={
$1(d){this.a.lT(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:23}
B.b9g.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9d.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aW(Date.now(),0,!1)
x.CW=C.U},
$S:0}
B.b9e.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b9f.prototype={
$1(d){var x=this.a.c
if(x!=null)A.Q(x,!1).bX()},
$S:7}
B.b9q.prototype={
$1(d){return A.A(y.N,y.z)},
$S:208}
B.b8T.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b8R.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b8S.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b8W.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8Q.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e5,x,x,x),v=this.a,u=A.dv(A.d(v,x,x,x,x,x,C.e5,x,x,x),x,C.q,x,x,x,C.A)
return A.bA(A.a([A.aG(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.b8O(d),x,x),A.aG(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.b8P(v,d),x,x)],y.p),D.qp,u,x,w)},
$S:6}
B.b8O.prototype={
$0(){return A.Q(this.a,!1).bX()},
$S:0}
B.b8P.prototype={
$0(){var x,w,v=null
A.zk(new A.rr(this.a))
x=this.b
A.Q(x,!1).bX()
w=A.b("Statistiques copi\xe9es.")
x.A(y.q).f.I(A.K(v,v,v,v,v,C.h,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b8U.prototype={
$0(){},
$S:0}
B.b8V.prototype={
$0(){},
$S:0}
B.b98.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Q(w,!1).bX()
x.Gd()},
$S:0}
B.b99.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Q(w,!1).bX()
x.Gg()},
$S:0}
B.b9a.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Q(w,!1).bX()
x.FW()},
$S:0}
B.b9b.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Q(w,!1).N1().bl(0,new B.b97(x),y.H)},
$S:0}
B.b97.prototype={
$1(d){return this.a.am5()},
$S:10}
B.b9c.prototype={
$1(d){return A.f1(!0,A.H(this.a,C.m,C.f,C.G),C.N,!0)},
$S:112}
B.b9v.prototype={
$2(d,e){if(!d)this.a.IN()},
$S:259}
B.bGW.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c7V(A.a2(u,u,C.j,u,u,new A.ae(u,u,A.c1(C.t.b7(t*(1-s)),3),u,u,u,C.b0),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a2(u,u,C.j,u,u,new A.ae(u,u,A.c1(C.t,2),u,u,u,C.b0),u,w,u,u,u,u,u,w)
e.toString
return A.eA(C.a_,A.a([s,w,e],y.p),C.h,C.bn,u)},
$S:1085}
B.bUe.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aO(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1086}
B.aXi.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.S(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aXj.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aO2(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aXk.prototype={
$1(d){var x
if(d===D.Om){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aXh.prototype={
$0(){var x=this.a
if(x.ay){x.Cr()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.azF.prototype={
$1(d){return this.a.a4P()},
$S:20}
B.azG.prototype={
$0(){var x=this.a
if(!x.e)x.G6()},
$S:0}
B.bUT.prototype={
$1(d){return d.length!==0},
$S:12}
B.aNw.prototype={
$1(d){return this.a.push(B.bYq(d))},
$S:20}
B.aNx.prototype={
$1(d){return this.a.push(B.bYq(d))},
$S:20}
B.aNt.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:24}
B.aNu.prototype={
$1(d){},
$S:24}
B.aNv.prototype={
$1(d){},
$S:24}
B.aNi.prototype={
$0(){return!1},
$S:54}
B.aNj.prototype={
$0(){return!1},
$S:54}
B.aNk.prototype={
$1(d){J.fz(d,new B.aNh(this.a))},
$S:156}
B.aNh.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:44}
B.aSa.prototype={
$1(d){},
$S:24}
B.aSb.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Ih(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:24}
B.aSc.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cz1(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.c0C())switch(w.cx.a){case 0:w.cy=D.Or
break
case 1:w.cy=D.Os
break
case 3:w.cy=D.Ot
break
case 5:w.cy=D.Op
break
case 6:w.cy=D.Oq
break
case 7:w.cy=D.uG
break
default:break}},
$S:36}
B.aSd.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cz2(w.iceGatheringState)},
$S:36}
B.aSe.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cBd(w.signalingState)},
$S:36}
B.aSf.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cAN(w.connectionState)},
$S:36}
B.aSg.prototype={
$1(d){},
$S:36}
B.aSh.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bYq(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d4(w,A.a1(w).i("d4<1,ay>"))
v=J.cZ(w,new B.aS9(v),y.h)
u.$1(new B.SI(A.E(v,!0,v.$ti.i("aB.E")),x))}},
$S:24}
B.aS9.prototype={
$1(d){return new B.ot(d,this.a.as)},
$S:z+7}
B.aSi.prototype={
$2(d,e){var x,w,v=y.M.a(A.Es(d)),u=A.A(y.N,y.z)
for(x=v.ged(v),x=x.ga4(x);x.t();){w=x.gH(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.UK(d.type,u))},
$S:1087}
B.aSm.prototype={
$1(d){var x="id",w=y.f.a(A.Es(d)),v=J.dp(w)
if(v.av(w,x))v.j(w,x,C.e.v(A.iF(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.Ig()},
$S:z+8}
B.aSl.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Es(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bg(j)
x=d.maxFramerate
x=x==null?o:A.bg(x)
w=d.minBitrate
w=w==null?o:A.bg(w)
v=d.numTemporalLayers
v=v==null?o:A.bg(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bg(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.S(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.ccx(p.h(0,"priority"))
l=k==null?D.uH:k
this.a.push(new B.Ii(q,r,s,u,t,v,w,x,j,l,B.ccx(p.h(0,"networkPriority"))))},
$S:20}
B.aSk.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bg(v)
u=d.parameters
u=u==null?s:A.Es(u)
t=y.z
t=A.S(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abI())},
$S:20}
B.aSn.prototype={
$1(d){var x,w,v=A.A(y.N,y.z)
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
x=$.cgy()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bV0.prototype={
$1(d){return J.iK(self.window.navigator.userAgent,A.c7(d,!1,!1))},
$S:12}
B.aSt.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].X(0)
C.b.ab(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aeE(t)
v=y.bU.c
w.push(A.hu(t,"canplay",new B.aSp(x),!1,v))
w.push(A.hu(t,"resize",new B.aSq(x),!1,v))
w.push(A.hu(t,"error",new B.aSr(t),!1,v))
w.push(A.hu(t,"ended",new B.aSs(),!1,v))
return t},
$S:146}
B.aSp.prototype={
$1(d){this.a.aow()},
$S:20}
B.aSq.prototype={
$1(d){this.a.aow()},
$S:20}
B.aSr.prototype={
$1(d){var x,w,v=this.a.error
A.po("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.JD.h(0,A.aq(v,"code"))
x.toString
w=!J.q(A.aq(v,"message"),"")?A.aq(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.oD(x,C.JC.h(0,A.aq(v,"code")),w,null))},
$S:32}
B.aSs.prototype={
$1(d){},
$S:20}
B.aSu.prototype={
$0(){},
$S:0}
B.aSw.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aSv.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aHz("RTCVideoRenderer-"+w.Q)
else w=A.a2(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.bC(A.a2(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1088}
B.aGL.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.i2(w.glU(w),new B.aGK(v),w.grA())},
$S:0}
B.aGK.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.akI()
x=x.b
x===$&&A.e()
x.aA(0)},
$S:0}
B.bcR.prototype={
$1(d){},
$S:23}
B.ayA.prototype={
$1(d){this.a.d3(0,this.b)},
$S:24}
B.ayB.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hH(new B.JX("Failed to connect WebSocket"))
else this.b.afY(1006,"error")},
$S:24}
B.ayC.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cA("data")
if(typeof x==="string")w.b=new B.Js(A.bR(x))
else if(typeof x==="object"&&A.c55(y.m.a(x),"ArrayBuffer"))w.b=new B.F5(A.QX(y.R.a(x),0,null))
else throw A.l(A.am("unexpected message type: "+J.aD(x).k(0)))
v.E(0,w.be())},
$S:32}
B.ayD.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d3(0,this.b)
this.b.afY(d.code,d.reason)},
$S:24}
B.av8.prototype={
$1(d){var x=d.b,w=this.a
new A.d1(x,A.v(x).i("d1<1>")).dh(new B.av5(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d1(x,A.v(x).i("d1<1>")).boz(new B.av6(d),new B.av7(w,d))
w.f.dl(0)},
$S:z+10}
B.av5.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Js
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.F5
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.Fw){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.aA(0)}}},
$S:z+11}
B.av6.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.aA(B.bZE())
s=A.bM(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.act(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.act(new Uint8Array(A.bJ(u)))
break $label1$1}t=A.aZ("Cannot send "+J.aD(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a8(r) instanceof B.JW))throw r}},
$S:16}
B.av7.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.xZ(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a8(q) instanceof B.JW))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.av9.prototype={
$1(d){var x,w=d instanceof A.Vv?d:new B.afL(J.m(d)),v=this.a
v.f.hH(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.iQ(w)
v=v.a
v===$&&A.e()
v.aA(0)},
$S:36};(function aliases(){var x=B.G6.prototype
x.aBw=x.aA
x=B.a2I.prototype
x.aFj=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.XB.prototype,"gaon","aoo",2)
w(v,"galJ","IN",0)
w(v,"gam4","am5",1)
w(v,"gaeY","Qo",0)
w(v,"gaeX","Qn",0)
w(v,"gaeV","Ql",0)
w(v,"gaeW","Gd",0)
w(v,"gaeZ","Qp",0)
w(v,"gakR","b0H",1)
x(v=B.a5s.prototype,"gb4F","b4G",6)
w(v,"gb3_","a4P",1)
w(B.SJ.prototype,"ge1","l",0)
w(B.SM.prototype,"gb_t","b_u",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a3,[B.G6,B.awr,B.J1,B.a5M,B.aXg,B.a5s,B.a99,B.aS7,B.QA,B.Hn,B.aNg,B.SG,B.SH,B.aSo,B.aec,B.Yi,B.aeb,B.z8,B.ug,B.JX,B.afL,B.Ih,B.bZ_,B.abI,B.Ii,B.Ig,B.aSj,B.Cc,B.UK,B.SI,B.SK])
v(B.Ul,A.fK)
w(A.zl,[B.aYo,B.bTO,B.b9x,B.b9w,B.b9k,B.b9i,B.b9l,B.b9m,B.b9h,B.b8X,B.b9_,B.b91,B.b8Z,B.b92,B.b93,B.b8Y,B.b9g,B.b9d,B.b9e,B.b8T,B.b8R,B.b8S,B.b8W,B.b8O,B.b8P,B.b8U,B.b8V,B.b98,B.b99,B.b9a,B.b9b,B.aXh,B.azG,B.aNi,B.aNj,B.aSu,B.aSw,B.aGL,B.aGK,B.av7])
w(A.pC,[B.aYp,B.bTP,B.awt,B.b9j,B.b9n,B.b9o,B.b9p,B.b90,B.b94,B.b95,B.b96,B.b9r,B.b9s,B.b9t,B.b9u,B.b9f,B.b9q,B.b8Q,B.b97,B.b9c,B.bUe,B.aXi,B.aXj,B.aXk,B.azF,B.bUT,B.aNw,B.aNx,B.aNt,B.aNu,B.aNv,B.aNk,B.aSa,B.aSb,B.aSc,B.aSd,B.aSe,B.aSf,B.aSg,B.aSh,B.aS9,B.aSm,B.aSl,B.aSk,B.aSn,B.bV0,B.aSt,B.aSp,B.aSq,B.aSr,B.aSs,B.bcR,B.ayA,B.ayB,B.ayC,B.ayD,B.av8,B.av5,B.av6,B.av9])
w(A.W,[B.vI,B.Lg,B.SL])
w(A.a_,[B.XB,B.a2I,B.SM])
w(A.NI,[B.b9v,B.bGW,B.aNh,B.aSi,B.aSv])
w(A.Y,[B.ahQ,B.Wx,B.y6])
v(B.amF,B.a2I)
v(B.aS8,B.aS7)
v(B.ot,B.QA)
v(B.a9J,B.Hn)
v(B.Qz,B.aNg)
v(B.abH,B.SG)
v(B.abJ,B.SH)
v(B.bZ0,B.aSo)
v(B.SJ,A.dx)
w(B.aec,[B.a7Q,B.av4])
w(B.ug,[B.Js,B.F5,B.Fw])
v(B.JW,B.JX)
v(B.arV,B.G6)
w(A.ajv,[B.x9,B.SF,B.x7,B.nh,B.abK,B.x8])
x(B.a2I,A.ez)})()
A.arv(b.typeUniverse,JSON.parse('{"G6":{"ee":["1"]},"Ul":{"fK":["1","2"],"fK.S":"1","fK.T":"2"},"Lg":{"W":[],"n":[]},"vI":{"W":[],"n":[]},"XB":{"a_":["vI"]},"ahQ":{"Y":[],"n":[]},"Wx":{"Y":[],"n":[]},"y6":{"Y":[],"n":[]},"amF":{"a_":["Lg"]},"ot":{"QA":[]},"a9J":{"Hn":[]},"abH":{"SG":[]},"abJ":{"SH":[]},"SJ":{"dx":["SK"],"aT":[]},"SL":{"W":[],"n":[]},"SM":{"a_":["SL"]},"Yi":{"ee":["1"]},"z8":{"bZD":[]},"Js":{"ug":[]},"F5":{"ug":[]},"Fw":{"ug":[]},"JX":{"bI":[]},"JW":{"bI":[]},"arV":{"ee":["@"]},"afL":{"bI":[]}}'))
A.c9f(b.typeUniverse,JSON.parse('{"G6":1,"Yi":1,"aec":1}'))
var y=(function rtii(){var x=A.av
return{b:x("z8"),L:x("bI"),_:x("au<@>"),x:x("au<~>"),T:x("C<ah<o,M>>"),t:x("C<ah<o,@>>"),Q:x("C<Hn>"),B:x("C<abI>"),O:x("C<Ii>"),o:x("C<UK>"),d:x("C<jj<@>>"),s:x("C<o>"),p:x("C<n>"),r:x("C<a3?>"),m:x("ay"),M:x("Qi<a3?,a3?>"),l:x("G<ay>"),F:x("G<ah<o,@>>"),J:x("G<UK>"),j:x("G<@>"),I:x("G<w>"),P:x("ah<o,@>"),f:x("ah<@,@>"),E:x("QA"),G:x("Hn"),h:x("ot"),R:x("q5"),a:x("bo"),K:x("a3"),W:x("Ig"),Y:x("SG"),e:x("SH"),v:x("Cc"),Z:x("aeb<a3?>"),N:x("o"),i:x("qJ"),k:x("fY"),D:x("ug"),U:x("an<o>"),g:x("dn<J1>"),n:x("dn<~>"),V:x("be<z8>"),u:x("be<@>"),w:x("be<~>"),bU:x("XI<ay>"),C:x("pc<ay>"),cF:x("aC<z8>"),c:x("aC<@>"),d4:x("aC<~>"),q:x("E4"),y:x("M"),z:x("@"),S:x("w"),A:x("ay?"),cO:x("ah<o,@>?"),X:x("a3?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qp=new A.P(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.r)
D.a0R=new B.a5M(C.bW)
D.a4x=new A.R(8,20,8,20)
D.a4T=new A.fb(1,C.by,C.vv,null)
D.B8=new A.a6(57639,"MaterialIcons",null,!1)
D.a6e=new A.a6(58337,"MaterialIcons",null,!1)
D.a6f=new A.a6(58341,"MaterialIcons",null,!1)
D.a6m=new A.a6(58721,"MaterialIcons",null,!0)
D.a6r=new A.a6(58888,"MaterialIcons",null,!1)
D.a6t=new A.a6(59048,"MaterialIcons",null,!1)
D.a6u=new A.a6(59049,"MaterialIcons",null,!1)
D.a92=new A.al(C.n7,null,C.i,null,null)
D.a91=new A.al(C.n7,28,C.i,null,null)
D.a6z=new A.a6(61044,"MaterialIcons",null,!1)
D.a9d=new A.al(D.a6z,null,C.i,null,null)
D.Bl=new A.a6(58923,"MaterialIcons",null,!1)
D.a9g=new A.al(D.Bl,null,C.i,null,null)
D.a9f=new A.al(D.Bl,20,C.i,null,null)
D.aiS=A.a(x([1,2,4,8,16]),A.av("C<w>"))
D.E4=A.a(x([]),y.Q)
D.JV=new A.fH("FlutterWebRTC.Method",C.bj,null)
D.ayb=new B.nh(0,"RTCIceConnectionStateNew")
D.ayc=new B.nh(1,"RTCIceConnectionStateChecking")
D.ayd=new B.nh(2,"RTCIceConnectionStateCompleted")
D.aye=new B.nh(3,"RTCIceConnectionStateConnected")
D.ayf=new B.nh(4,"RTCIceConnectionStateCount")
D.Om=new B.nh(5,"RTCIceConnectionStateFailed")
D.ayg=new B.nh(6,"RTCIceConnectionStateDisconnected")
D.On=new B.nh(7,"RTCIceConnectionStateClosed")
D.Oo=new B.SF(0,"RTCIceGatheringStateNew")
D.ayh=new B.SF(1,"RTCIceGatheringStateGathering")
D.ayi=new B.SF(2,"RTCIceGatheringStateComplete")
D.uG=new B.x7(0,"RTCPeerConnectionStateClosed")
D.Op=new B.x7(1,"RTCPeerConnectionStateFailed")
D.Oq=new B.x7(2,"RTCPeerConnectionStateDisconnected")
D.Or=new B.x7(3,"RTCPeerConnectionStateNew")
D.Os=new B.x7(4,"RTCPeerConnectionStateConnecting")
D.Ot=new B.x7(5,"RTCPeerConnectionStateConnected")
D.Ou=new B.x8(0,"veryLow")
D.uH=new B.x8(1,"low")
D.Ov=new B.x8(2,"medium")
D.Ow=new B.x8(3,"high")
D.ayj=new B.x9(0,"RTCSignalingStateStable")
D.ayk=new B.x9(1,"RTCSignalingStateHaveLocalOffer")
D.ayl=new B.x9(2,"RTCSignalingStateHaveRemoteOffer")
D.aym=new B.x9(3,"RTCSignalingStateHaveLocalPrAnswer")
D.ayn=new B.x9(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Ox=new B.x9(5,"RTCSignalingStateClosed")
D.ayo=new B.SK(0,0,0)
D.uI=new B.abK(0,"RTCVideoViewObjectFitContain")
D.Oy=new B.abK(1,"RTCVideoViewObjectFitCover")
D.w2=new A.B(!0,C.az,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aGg=new A.B(!0,C.i,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.c_y=null
$.c8n=!1
$.c6y=1
$.cBB=A.S(["very-low",D.Ou,"low",D.uH,"medium",D.Ov,"high",D.Ow],y.N,A.av("x8"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cFd","auv",()=>new B.aS8())
x($,"cDi","c0C",()=>C.c.q(A.aq(A.aq(A.aq(A.c0h(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cKa","cgy",()=>A.S([D.Ou,"very-low",D.uH,"low",D.Ov,"medium",D.Ow,"high"],A.av("x8"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"XTiJ/Ij64UEW9H5ghTfqvibghC0=");