(function(){
var CS=(document.body?getComputedStyle(document.body):getComputedStyle(document.documentElement));
function V(n,d){var v=(CS.getPropertyValue(n)||"").trim();return v||d}
var L=V("--ink","#1f2328"),R=V("--pri","#c8102e"),O=V("--acc","#d97706"),G=V("--mut","#5b636b"),BG=V("--bg","#f6f1e7"),C=V("--chip","#efe6d2");
function T(x,y,t,c,s){if(String(t).length>15)return "";return '<text transform="translate('+x+','+y+') scale(-1,1)" direction="rtl" fill="'+(c||L)+'" font-size="'+(s||14)+'" text-anchor="middle" font-weight="bold">'+t+'</text>'}
function Pn(x,y,o){o=o||{};var c=o.c||L,a=o.a||"down",s='<g stroke="'+c+'" stroke-width="3" stroke-linecap="round" fill="none">';
s+='<circle cx="'+x+'" cy="'+(y-36)+'" r="8" fill="'+BG+'"/><line x1="'+x+'" y1="'+(y-28)+'" x2="'+x+'" y2="'+(y-8)+'"/>';
if(o.walk)s+='<line x1="'+x+'" y1="'+(y-8)+'" x2="'+(x-8)+'" y2="'+(y+10)+'"><animate attributeName="x2" values="'+(x-8)+';'+(x+6)+';'+(x-8)+'" dur=".5s" repeatCount="indefinite"/></line><line x1="'+x+'" y1="'+(y-8)+'" x2="'+(x+8)+'" y2="'+(y+10)+'"><animate attributeName="x2" values="'+(x+8)+';'+(x-6)+';'+(x+8)+'" dur=".5s" repeatCount="indefinite"/></line>';else s+='<line x1="'+x+'" y1="'+(y-8)+'" x2="'+(x-8)+'" y2="'+(y+10)+'"/><line x1="'+x+'" y1="'+(y-8)+'" x2="'+(x+8)+'" y2="'+(y+10)+'"/>';
if(o.sit)s='<g stroke="'+c+'" stroke-width="3" stroke-linecap="round" fill="none"><circle cx="'+x+'" cy="'+(y-26)+'" r="8" fill="'+BG+'"/><line x1="'+x+'" y1="'+(y-18)+'" x2="'+x+'" y2="'+(y)+'"/><polyline points="'+x+','+y+' '+(x+14)+','+y+' '+(x+14)+','+(y+14)+'"/>';
var ay=o.sit?y-12:y-22;
if(a=="wave")s+='<line x1="'+x+'" y1="'+ay+'" x2="'+(x-11)+'" y2="'+(ay+10)+'"/><line x1="'+x+'" y1="'+ay+'" x2="'+(x+12)+'" y2="'+(ay-14)+'"><animate attributeName="y2" values="'+(ay+10)+';'+(ay-14)+';'+(ay+10)+'" dur="1.4s" repeatCount="indefinite"/><animate attributeName="x2" values="'+(x+11)+';'+(x+12)+';'+(x+11)+'" dur="1.4s" repeatCount="indefinite"/></line>';else if(a=="up")s+='<line x1="'+x+'" y1="'+ay+'" x2="'+(x-12)+'" y2="'+(ay-14)+'"/><line x1="'+x+'" y1="'+ay+'" x2="'+(x+12)+'" y2="'+(ay-14)+'"/>';
else if(a=="point")s+='<line x1="'+x+'" y1="'+ay+'" x2="'+(x+16)+'" y2="'+(ay-4)+'"/><line x1="'+x+'" y1="'+ay+'" x2="'+(x-10)+'" y2="'+(ay+10)+'"/>';
else s+='<line x1="'+x+'" y1="'+ay+'" x2="'+(x-11)+'" y2="'+(ay+10)+'"/><line x1="'+x+'" y1="'+ay+'" x2="'+(x+11)+'" y2="'+(ay+10)+'"/>';
return s+'</g>'}
function Bl(x,y,r){r=r||7;return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+O+'" stroke="'+L+'" stroke-width="1.5"/><path d="M'+(x-r+2)+' '+y+' Q'+x+' '+(y-3)+' '+(x+r-2)+' '+y+'" stroke="#7c2d12" fill="none" stroke-width="1.2"/>'}
function Ey(x,y,k,sc){k=k||1;var an=sc?'<animate attributeName="cx" values="-4;4;-4" dur="2.2s" repeatCount="indefinite"/>':'';return '<g transform="translate('+x+','+y+') scale('+k+')"><path d="M-14 0 Q0 -13 14 0 Q0 13 -14 0Z" fill="'+BG+'" stroke="'+O+'" stroke-width="2.5"/><circle r="5" fill="'+O+'">'+an+'</circle><circle r="2" fill="#000">'+an+'</circle></g>'}
function Ar(x1,y1,x2,y2,c,d){c=c||O;var a=Math.atan2(y2-y1,x2-x1),hh=7;return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="2.5"'+(d?' stroke-dasharray="5 4"><animate attributeName="stroke-dashoffset" from="18" to="0" dur="1s" repeatCount="indefinite"/></line>':'/>')+'<polygon fill="'+c+'" points="'+x2+','+y2+' '+(x2-hh*Math.cos(a-0.5))+','+(y2-hh*Math.sin(a-0.5))+' '+(x2-hh*Math.cos(a+0.5))+','+(y2-hh*Math.sin(a+0.5))+'"/>'}
function Cn(x,y){return '<polygon points="'+x+','+(y-12)+' '+(x-8)+','+y+' '+(x+8)+','+y+'" fill="'+O+'"/>'}
function Ck(x,y,t,d){d=d||4;return '<circle cx="'+x+'" cy="'+y+'" r="15" fill="'+BG+'" stroke="'+O+'" stroke-width="2.5"/><line x1="'+x+'" y1="'+y+'" x2="'+(x+7)+'" y2="'+y+'" stroke="'+L+'" stroke-width="2"/><line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y-10)+'" stroke="'+O+'" stroke-width="2.2"><animateTransform attributeName="transform" type="rotate" from="0 '+x+' '+y+'" to="360 '+x+' '+y+'" dur="'+d+'s" repeatCount="indefinite"/></line>'+T(x,y+30,t,O,12)}
function Bd(x,y,w,h,t,c){return '<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="6" fill="'+c+'" opacity=".92"/>'+T(x,y+4,t,"#fff",12)}
function Bu(x,y,w,t,c){c=c||O;return '<rect x="'+(x-w/2)+'" y="'+(y-14)+'" width="'+w+'" height="28" rx="14" fill="'+BG+'" stroke="'+c+'" stroke-width="2.5"/>'+T(x,y+4,t,L,12)}
function Ph(x,y,inner){return '<rect x="'+(x-30)+'" y="'+(y-48)+'" width="60" height="96" rx="9" fill="'+C+'" stroke="'+G+'" stroke-width="3"/>'+inner}
function Ct(x,y,t){return '<circle cx="'+x+'" cy="'+y+'" r="18" fill="'+R+'"/>'+T(x,y+5,t,"#fff",13)}
function Fl(x1,x2,y){return '<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" stroke="'+G+'" stroke-width="2" stroke-dasharray="6 5"/>'}
function Ck2(x,y){return '<polyline points="'+(x+9)+','+y+' '+(x+2)+','+(y+8)+' '+(x-11)+','+(y-10)+'" fill="none" stroke="'+O+'" stroke-width="4" stroke-linecap="round"/>'}
function Xx(x,y,c){c=c||R;return '<g stroke="'+c+'" stroke-width="4" stroke-linecap="round"><line x1="'+(x-9)+'" y1="'+(y-9)+'" x2="'+(x+9)+'" y2="'+(y+9)+'"/><line x1="'+(x+9)+'" y1="'+(y-9)+'" x2="'+(x-9)+'" y2="'+(y+9)+'"/></g>'}
function Nb(x,y,w,h){var s='<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="6" fill="'+C+'" stroke="'+G+'" stroke-width="2.5"/>';for(var i=1;i<4;i++)s+='<line x1="'+(x-w/2+10)+'" y1="'+(y-h/2+i*h/4.5)+'" x2="'+(x+w/2-10)+'" y2="'+(y-h/2+i*h/4.5)+'" stroke="'+G+'" stroke-width="1.5"/>';return s}
function Sc(x,y,v,t){var s='<rect x="'+(x-60)+'" y="'+(y-5)+'" width="120" height="10" rx="5" fill="'+C+'" stroke="'+G+'"/>';s+='<rect x="'+(x-60)+'" y="'+(y-5)+'" width="'+(12*v)+'" height="10" rx="5" fill="'+R+'"/>';return s+T(x,y+26,t,L,12)}
function Wv(x,y,n){var s='';for(var i=1;i<=n;i++)s+='<path d="M'+(x+i*9)+' '+(y-6-i*2)+' Q'+(x+i*9+5)+' '+y+' '+(x+i*9)+' '+(y+6+i*2)+'" fill="none" stroke="'+O+'" stroke-width="2.5"/>';return s}
function Cr(x,y,r,t){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="rgba(249,115,22,.18)" stroke="'+O+'" stroke-width="3"/>'+T(x,y+4,t,L,13)}
function W(n,body,lab){return '<svg viewBox="0 0 300 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(lab||"")+'"><rect width="300" height="140" rx="12" fill="'+BG+'"/><g transform="translate(300,0) scale(-1,1)">'+body+'</g><circle cx="272" cy="24" r="15" fill="'+R+'"/><text x="272" y="30" fill="#fff" font-size="17" text-anchor="middle" font-weight="bold">'+n+'</text></svg>'}
var KT='keyTimes="0;.45;.8;1" calcMode="spline" keySplines=".45 0 .55 1;0 0 1 1;.45 0 .55 1"';
function ez(vals,dur,type){return '<animateTransform attributeName="transform" type="'+type+'" values="'+vals+'" '+KT+' dur="'+dur+'s" repeatCount="indefinite"/>'}
function Tr(inner,dx,dy,dur){return '<g>'+inner+ez('0 0;'+dx+' '+dy+';'+dx+' '+dy+';0 0',dur||3,'translate')+'</g>'}
function Sk(inner,cx,cy,a,b,dur){return '<g transform="translate('+cx+' '+cy+')"><g><g transform="translate('+(-cx)+' '+(-cy)+')">'+inner+'</g>'+ez(a+' '+a+';'+b+' '+b+';'+b+' '+b+';'+a+' '+a,dur||3,'scale')+'</g></g>'}
function Pu(inner,cx,cy,dur){return Sk(inner,cx,cy,1,1.22,dur||1.6)}
function Pp(inner,cx,cy,dur){return Sk(inner,cx,cy,0.05,1,dur||3)}
function Rt(inner,cx,cy,dur){return '<g>'+inner+'<animateTransform attributeName="transform" type="rotate" from="0 '+cx+' '+cy+'" to="360 '+cx+' '+cy+'" dur="'+dur+'s" repeatCount="indefinite"/></g>'}
function Sq(inner,t,dur){var a=Math.min(.95,t);return '<g opacity="0">'+inner+'<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;'+a+';'+(a+.02)+';.92;1" dur="'+dur+'s" repeatCount="indefinite"/></g>'}
function Bk(inner,pat,dur){return '<g>'+inner+'<animate attributeName="opacity" values="'+pat+'" calcMode="discrete" dur="'+dur+'s" repeatCount="indefinite"/></g>'}
function Gr(inner,cx,y,w,h,dur){return '<g>'+inner+'</g>'}
function Bar(x,y,w,h,c,dur,t){var a=Math.min(.9,t||0);return '<rect x="'+x+'" y="'+(y+h)+'" width="'+w+'" height="0" fill="'+c+'"><animate attributeName="height" values="0;0;'+h+';'+h+';0" keyTimes="0;'+a+';'+Math.min(.97,a+.25)+';.95;1" dur="'+dur+'s" repeatCount="indefinite"/><animate attributeName="y" values="'+(y+h)+';'+(y+h)+';'+y+';'+y+';'+(y+h)+'" keyTimes="0;'+a+';'+Math.min(.97,a+.25)+';.95;1" dur="'+dur+'s" repeatCount="indefinite"/></rect>'}
var A={};
A.k1=[
W(1,Pn(70,105)+Pu(Bl(190,100,9),190,100,2)+Ey(70,28,1,1)+Ar(84,34,184,92,O,1)+Ck(235,100,"30 ثانية",4)+T(150,128,"ثبّت نظرك على الكرة الساكنة",L,11),"ثبّت النظر"),
W(2,Pn(50,105,{a:"point"})+Pn(250,105)+Tr(Bl(150,85,8),72,0,3.6).replace('0 0;72 0;72 0;0 0','-72 0;72 0;72 0;-72 0')+Ey(150,28,1,1)+Ar(62,75,138,80,O)+Ar(238,75,162,80,O)+T(150,128,"الكرة تتحرك بين زميلين",L,11),"كرة بين زميلين"),
W(3,Pn(70,105,{a:"point"})+Pn(210,105,{c:G})+Pu('<circle cx="203" cy="119" r="10" fill="none" stroke="'+O+'" stroke-width="3"/>',203,119,1.4)+Ey(70,28,1,1)+Ar(84,34,198,108,O,1)+Ck(255,100,"10 ثانية",4),"نقطة واحدة"),
];
A.k2=[
W(1,Ph(70,70,Bk(T(70,60,"أحمر",O,16),"1;0;0",4.5)+Bk(T(70,60,"أحمر",'#2563eb',16),"0;1;0",4.5)+Bk(T(70,60,"أحمر",R,16),"0;0;1",4.5)+Bk('<rect x="46" y="82" width="14" height="14" rx="2" fill="none" stroke="#fff" stroke-width="2"/>',"1;0;0",4.5)+Bk('<rect x="60" y="82" width="14" height="14" rx="2" fill="none" stroke="#fff" stroke-width="2"/>',"0;1;0",4.5)+Bk('<rect x="74" y="82" width="14" height="14" rx="2" fill="none" stroke="#fff" stroke-width="2"/>',"0;0;1",4.5)+'<rect x="48" y="84" width="10" height="10" rx="2" fill="'+O+'"/><rect x="62" y="84" width="10" height="10" rx="2" fill="#2563eb"/><rect x="76" y="84" width="10" height="10" rx="2" fill="'+R+'"/>')+Ar(120,70,168,70)+T(215,62,"اختر لون الحبر",L,13)+T(215,84,"لا الكلمة",O,13)+Ck(250,98,"60 ثانية",5),"ستروب"),
W(2,Pn(55,105,{a:"up"})+Tr(Bd(130,45,56,36,"مهم",R),0,-12,4)+Tr(Bd(195,45,56,36,"تجاهل",G),0,0,4)+Pn(245,105,{a:"wave"})+Bk(Ar(235,70,140,56,O,1),"1;1;0;0",4),"لوحان"),
W(3,Pn(75,105)+Pn(225,105,{c:G,a:"wave"})+Pu('<circle cx="238" cy="78" r="12" fill="none" stroke="'+O+'" stroke-width="3"/>',238,78,1.4)+Ey(75,28,1,1)+Ar(90,34,230,76,O,1)+T(150,132,"راقب الكتف المفتوح للخصم",L,11),"كتف الخصم"),
];
A.k3=[
W(1,Ph(75,70,Bk('<rect x="58" y="58" width="34" height="34" rx="4" fill="'+R+'"/>',"0;0;1;1",3))+Tr(Ar(125,95,92,80),-4,-3,3)+Pu(Ct(215,60,"20"),215,60,1.5)+T(215,100,"محاولة",L,12)+T(215,120,"اضغط فور ظهور المربع",O,11),"زمن الاستجابة"),
W(2,Pn(55,95,{sit:1,c:G})+Pn(150,95,{c:G})+Pn(245,95,{c:G,a:"up"})+Bk(Pn(55,95,{sit:1}),"1;0;0",3)+Bk(Pn(150,95),"0;1;0",3)+Bk(Pn(245,95,{a:"up"}),"0;0;1",3)+T(55,128,"جلوس",L,11)+T(150,128,"وقوف",L,11)+T(245,128,"ظهر للكرة",L,11)+Tr(Bl(100,50,6),0,-6,1.5)+Tr(Bl(195,50,6),0,-6,1.5),"أوضاع مختلفة"),
W(3,Tr(Pn(60,105,{a:"point",walk:1}),128,0,3)+Pp(Bu(80,28,52,"3",R),80,28,3)+Ar(75,100,200,100)+Pu(Cn(225,108),225,100,1)+Ck(260,95,"أقل من ثانية",1.5),"قرار سريع"),
];
A.k4=[
W(1,Pn(100,110)+Pu('<circle cx="150" cy="40" r="7" fill="'+BG+'" stroke="'+G+'"/><circle cx="135" cy="62" r="4" fill="'+BG+'" stroke="'+G+'"/>',150,50,2)+'<ellipse cx="205" cy="48" rx="68" ry="30" fill="'+BG+'" stroke="'+O+'" stroke-width="2.5"/>'+Pu(Bl(205,48,10),205,48,1.6)+T(205,100,"مهارة واحدة",L,12),"اختر مهارة"),
W(2,Ey(70,30,1.2,1)+'<ellipse cx="150" cy="115" rx="26" ry="9" fill="'+C+'" stroke="'+L+'" stroke-width="2"/><ellipse cx="205" cy="118" rx="26" ry="9" fill="'+C+'" stroke="'+L+'" stroke-width="2"/>'+Tr(Bl(178,70,10),0,-18,2.4).replace('0 0;0 -18;0 -18;0 0','0 20;0 -6;0 -6;0 20')+Ck(250,60,"60 ثانية",4)+T(110,90,"من عينيك",O,13),"منظور داخلي"),
W(3,Pn(90,105)+'<rect x="150" y="30" width="110" height="80" rx="8" fill="none" stroke="'+O+'" stroke-width="2.5" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="0" to="-20" dur="1.2s" repeatCount="indefinite"/></rect>'+Pn(205,100,{c:G,a:"wave"})+Ey(130,50,.8,1)+T(205,128,"تشاهد نفسك",L,12)+Ck(40,92,"60 ثانية",4),"منظور خارجي"),
W(4,Pn(80,105,{a:"wave"})+Sq(Wv(100,60,1),0.1,2)+Sq(Wv(100,60,2),0.25,2)+Sq(Wv(100,60,3),0.4,2)+T(160,70,"صوت",O,13)+Pu('<path d="M200 90 q15 -35 35 -10 q-5 25 -35 10z" fill="'+R+'"/>',218,80,1.4)+T(220,118,"إحساس عضلي",L,12),"صوت وإحساس"),
W(5,Bl(60,70,10)+Sq(Xx(105,70),0.2,4)+Sq(Ar(125,70,170,70),0.45,4)+Sq(Ck2(200,70),0.65,4)+Sq(T(105,105,"خطأ",R,13),0.2,4)+Sq(T(200,105,"تصحيح",O,13),0.65,4)+T(150,130,"تصور الخطأ ثم تصحيحه",L,11),"خطأ ثم تصحيح"),
];
A.k5=[
W(1,Pn(60,108,{a:"wave"})+Pp(Bu(185,60,130,"عين على الكرة"),185,60,3)+Sq(T(185,102,"1 إلى 3 كلمات",O,13),0.4,3)+Sq(Ar(75,78,125,62,G),0.2,3),"عبارة قصيرة"),
W(2,Pp(Bu(100,45,130,"عين على الكرة",O),100,45,4)+Sq(T(100,80,"تعليمية: مهارة دقيقة",L,11),0.15,4)+Pp(Bu(210,105,100,"هيا",R),210,105,4).replace('values="0.05 0.05;1 1;1 1;0.05 0.05"','values="0.05 0.05;1 1;1 1;0.05 0.05"')+Sq(T(210,128,"تحفيزية: طاقة",L,11),0.55,4),"نوعان"),
W(3,Tr(Pn(70,105,{walk:1}),70,0,2.6)+Cn(150,112)+Cn(190,112)+Ar(85,100,140,100,G)+Pu(Ct(245,60,"\u202A×10\u202C"),245,60,1.3)+T(150,130,"10 تكرارات في التدريب",L,11)+Pp(Bu(95,25,60,"هيا",O),95,25,2.6),"10 تكرارات"),
W(4,'<rect x="20" y="30" width="260" height="90" rx="8" fill="none" stroke="'+G+'" stroke-width="2"/><line x1="150" y1="30" x2="150" y2="120" stroke="'+G+'" stroke-width="2"/>'+Tr(Pn(100,100,{walk:1}),-30,0,3)+Tr(Bl(125,100,6),-30,0,3)+Pp(Bu(100,22,76,"هيا",O),100,22,3)+T(215,78,"في المباراة",R,14)+T(215,98,"بعد الإتقان",L,12),"في المباراة"),
];
A.k6=[
W(1,Nb(150,62,230,70)+Sq(T(215,65,"سلوك",O,14),0.1,4.5)+Sq(T(183,65,"+",L,14),0.3,4.5)+Sq(T(150,65,"رقم",L,14),0.35,4.5)+Sq(T(117,65,"+",L,14),0.55,4.5)+Sq(T(85,65,"وقت",R,14),0.6,4.5)+T(150,125,"هدف واحد للأسبوع",L,12),"صيغة الهدف"),
W(2,'<rect x="60" y="100" width="50" height="14" fill="'+G+'"/><rect x="110" y="86" width="50" height="28" fill="'+G+'"/>'+Pu('<rect x="160" y="72" width="50" height="42" fill="'+O+'"/>',185,93,1.6)+Tr(Pn(85,86,{walk:1}),100,-30,3.2)+T(150,132,"خطوة يومية صغيرة",L,12),"خطوة يومية"),
W(3,'<rect x="40" y="55" width="220" height="30" rx="4" fill="'+C+'" stroke="'+O+'" stroke-width="2.5"/>'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<line x1="'+(60+i*22)+'" y1="55" x2="'+(60+i*22)+'" y2="'+(i%2?70:78)+'" stroke="'+O+'" stroke-width="2"/>'}).join("")+Tr('<polygon points="50,40 62,40 56,52" fill="'+R+'"/>',180,0,3.4)+T(150,115,"كيف سأقيسه؟",L,13),"القياس"),
W(4,'<rect x="80" y="30" width="140" height="80" rx="8" fill="'+C+'" stroke="'+G+'" stroke-width="2.5"/><rect x="80" y="30" width="140" height="22" rx="8" fill="'+R+'"/>'+T(150,46,"الأحد",L,13)+Pp(Ck2(150,82),150,82,3)+T(150,130,"مراجعة كل أحد",L,12),"مراجعة أسبوعية"),
];
A.k7=[
W(1,[0,1,2,3].map(function(i){return '<circle cx="'+(60+i*60)+'" cy="65" r="20" fill="'+BG+'" stroke="'+O+'" stroke-width="3"/>'+T(60+i*60,71,i+1,L,16)+Sq('<circle cx="'+(60+i*60)+'" cy="65" r="20" fill="'+O+'" opacity=".45"/>',0.05+i*0.2,4.5)}).join("")+Ar(80,65,100,65,G)+Ar(140,65,160,65,G)+Ar(200,65,220,65,G)+T(150,115,"3 إلى 5 أفعال ثابتة قبل المهارة",L,11),"أفعال ثابتة"),
W(2,Nb(150,60,200,80)+Pp(T(150,58,"5 كلمات",O,16),150,58,3)+Sq(T(150,78,"روتيني مكتوب",L,12),0.3,3)+T(150,125,"اكتبه باختصار",L,11),"5 كلمات"),
W(3,Tr(Pn(80,105,{walk:1}),70,0,2.4)+Pu(Ct(190,55,"\u202A×50\u202C"),190,55,1.2)+T(215,100,"في التدريب",L,13)+Ar(95,100,150,100,G),"50 مرة"),
W(4,Pn(70,105)+Bar(158,94,18,16,O,4.5,0.05)+Bar(186,78,18,32,O,4.5,0.2)+Bar(214,62,18,48,R,4.5,0.35)+Bar(242,46,18,64,R,4.5,0.5)+T(200,130,"ضغط تدريجي",L,12),"ضغط تدريجي"),
W(5,'<rect x="20" y="25" width="260" height="95" rx="8" fill="none" stroke="'+G+'" stroke-width="2"/>'+Pn(90,100,{a:"wave"})+Bl(120,105,6)+Pu('<rect x="175" y="60" width="40" height="36" rx="4" fill="'+O+'"/><path d="M183 60 v-10 a12 12 0 0 1 24 0 v10" fill="none" stroke="'+O+'" stroke-width="3"/>',195,70,2)+T(247,78,"بلا تعديل",R,13),"كما هو في المباراة"),
];
A.k8=[
W(1,Sk(Cr(95,70,28,"4"),95,70,0.6,1.5,4)+'<path d="M200 62 q-4 14 0 24 q6 4 12 0 q4 -10 0 -24" fill="none" stroke="'+L+'" stroke-width="3"/>'+Tr(Ar(185,90,200,74,O),6,-4,4)+T(205,45,"شهيق من الأنف",O,12)+T(95,128,"الدائرة تكبر",L,11),"شهيق"),
W(2,Sk(Cr(95,70,28,"6"),95,70,1.5,0.6,6)+'<ellipse cx="205" cy="75" rx="14" ry="7" fill="none" stroke="'+L+'" stroke-width="3"/>'+Tr(Ar(220,75,262,75,O),12,0,6)+T(205,45,"زفير من الفم",O,12)+T(95,128,"الدائرة تصغر",L,11),"زفير"),
W(3,[0,1,2,3,4,5,6,7,8,9].map(function(i){return '<circle cx="'+(48+i*23)+'" cy="62" r="8" fill="none" stroke="'+R+'" stroke-width="2"/>'+Sq('<circle cx="'+(48+i*23)+'" cy="62" r="8" fill="'+R+'"/>',0.04+i*0.085,5)}).join("")+T(150,100,"10 دورات",L,15),"10 دورات"),
W(4,'<rect x="20" y="45" width="120" height="10" rx="5" fill="'+C+'" stroke="'+G+'"/>'+'<rect x="20" y="45" width="0" height="10" rx="5" fill="'+R+'"><animate attributeName="width" values="0;0;96;96;0" keyTimes="0;.05;.4;.95;1" dur="5s" repeatCount="indefinite"/></rect><rect x="160" y="45" width="120" height="10" rx="5" fill="'+C+'" stroke="'+G+'"/><rect x="160" y="45" width="0" height="10" rx="5" fill="'+R+'"><animate attributeName="width" values="0;0;0;48;48;0" keyTimes="0;.05;.4;.75;.95;1" dur="5s" repeatCount="indefinite"/></rect>'+T(80,76,"قبل",L,12)+T(220,76,"بعد",L,12)+T(150,118,"من 1 إلى 10",O,13),"قبل وبعد"),
];
A.k9=[
W(1,Pn(80,105,{a:"wave"})+Pp(Bu(190,50,120,"نفس + كلمة",O),190,50,3)+Sq(Ar(95,80,140,58,G),0.2,3)+T(190,100,"اختر إشارتك",L,12),"إشارة"),
W(2,Pn(70,105)+Bl(120,110,6)+Sq(Xx(110,50),0.1,4)+Sq(Ar(125,55,180,55),0.35,4)+Pp(Bu(225,55,76,"إشارتي",O),225,55,4)+T(150,130,"بعد كل خطأ في التدريب",L,11),"بعد كل خطأ"),
W(3,Tr(Pn(70,105,{a:"point",walk:1}),110,0,3)+Ar(95,85,200,100)+Pu('<circle cx="215" cy="106" r="13" fill="none" stroke="'+O+'" stroke-width="3"/>',215,106,1.4)+T(215,50,"تمركز",O,14)+T(150,130,"عُد لمهمة خارجية فوراً",L,11),"مهمة خارجية"),
W(4,'<line x1="150" y1="20" x2="150" y2="120" stroke="'+G+'" stroke-width="2"/>'+Pn(80,100,{a:"wave"})+Tr(Xx(80,22),6,0,0.8)+T(80,128,"لا تحلل",L,12)+Pu(Nb(220,60,60,50),220,60,2)+T(220,125,"بعد المباراة",O,12),"لا تحلل أثناء اللعب"),
];
A.reset=[
W(1,Sk(Cr(150,68,26,"نفس"),150,68,0.7,1.35,4)+T(150,125,"نفس بطيء واحد",L,12),"نفس بطيء"),
W(2,Pn(70,105,{a:"wave"})+Pp(Bu(195,60,130,"عين على الكرة"),195,60,3)+Sq(Ar(85,80,130,66,G),0.25,3)+T(195,100,"جملة تعليمية قصيرة",L,12),"جملة قصيرة"),
W(3,Pn(60,105,{a:"point"})+Pu(Bl(175,100,8),175,100,1.4)+Pn(245,105,{c:G})+Ey(60,28,1,1)+Ar(75,32,168,90,O,1)+T(175,60,"أين الكرة؟",O,13)+T(245,52,"أين زميلي؟",L,12),"المهمة التالية"),
];
A.breath=[
W(1,Sk(Cr(110,70,44,"شهيق"),110,70,0.5,1,5)+Tr(Ar(180,70,235,70,O),8,0,5)+T(215,100,"5 ثوانٍ",L,13),"شهيق"),
W(2,Sk(Cr(110,70,44,"زفير"),110,70,1,0.5,5)+Tr(Ar(235,70,180,70,O),-8,0,5)+T(215,100,"5 ثوانٍ",L,13),"زفير"),
];
window.ARTH={W:W,T:T,Pn:Pn,Bl:Bl,Ey:Ey,Ar:Ar,Cn:Cn,Ck:Ck,Bd:Bd,Bu:Bu,Ph:Ph,Ct:Ct,Ck2:Ck2,Xx:Xx,Nb:Nb,Sc:Sc,Wv:Wv,Cr:Cr,Tr:Tr,Sk:Sk,Pu:Pu,Pp:Pp,Rt:Rt,Sq:Sq,Bk:Bk,Bar:Bar,L:L,R:R,O:O,G:G,BG:BG};
window.ART=A;
window.stepsOf=function(txt){return String(txt).split(/\s*\d+\)\s*/).map(function(s){return s.trim()}).filter(Boolean)};
var E_=function(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')};
window.stepBlock=function(key,txt){var im=A[key];if(!im)return "";var st=window.stepsOf(txt);
var h='<div class="stepwrap"><button class="b plb" type="button">▶ شغّل الخطوات بالحركة</button><div class="steps">';
for(var i=0;i<im.length;i++){h+='<div class="stp">'+im[i]+'<div class="stt"><b>'+(i+1)+'.</b> '+E_(st[i]||"")+'</div></div>'}
return h+'</div></div>'};
/* controller */
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function initBlock(w){if(w.getAttribute("data-w"))return;w.setAttribute("data-w","1");
var sv=[].slice.call(w.querySelectorAll("svg")),pn=[].slice.call(w.querySelectorAll(".stp")),btn=w.querySelector(".plb"),tm=null,idx=-1,run=false,vis=false;
function stopAll(){sv.forEach(function(s){try{s.pauseAnimations();s.setCurrentTime(0)}catch(e){}});pn.forEach(function(p){p.classList.remove("on")})}
function show(i){stopAll();idx=i;pn[i].classList.add("on");try{sv[i].setCurrentTime(0);sv[i].unpauseAnimations()}catch(e){}}
function next(){if(!run)return;if(!document.body.contains(w)){run=false;return}show((idx+1)%sv.length);tm=setTimeout(next,5200)}
function play(){if(run)return;run=true;btn.textContent="⏸ إيقاف";idx=-1;next()}
function stop(){run=false;clearTimeout(tm);btn.textContent="▶ شغّل الخطوات بالحركة";stopAll()}
stopAll();
btn.onclick=function(){run?stop():play()};
pn.forEach(function(p,i){p.onclick=function(){run=false;clearTimeout(tm);btn.textContent="▶ شغّل الخطوات بالحركة";show(i)}});
if(!RM&&window.IntersectionObserver){var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting&&!vis){vis=true;if(!run&&!w.getAttribute("data-u"))play()}else if(!e.isIntersecting&&vis){vis=false;if(run)stop()}})},{threshold:.55});io.observe(w);}
btn.addEventListener("click",function(){w.setAttribute("data-u","1")});
}
function scan(){[].slice.call(document.querySelectorAll(".stepwrap")).forEach(initBlock)}
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});scan();
})();
