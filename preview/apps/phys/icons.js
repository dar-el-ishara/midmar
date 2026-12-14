(function(){
var P={
book:"M5 3h10a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2zM17 5h2v15h-2M8 7h6M8 11h6",
flask:"M9 3h6M10 3v6L5 19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2l-5-10V3M8 15h8",
cap:"M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
trophy:"M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 21h8M10 17h4",
dumbbell:"M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12",
heart:"M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z",
calc:"M6 3h12v18H6zM9 7h6M9 11h2M13 11h2M9 15h2M13 15h2",
x:"M6 6l12 12M18 6L6 18",
pencil:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
trend:"M3 20h18M5 16l4-5 4 3 6-8",
bars:"M5 20V12M10 20V6M15 20V10M20 20V4",
trash:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13",
toolbox:"M3 8h18v12H3zM9 8V5h6v3M3 13h18",
robot:"M6 9h12a1 1 0 0 1 1 1v8H5v-8a1 1 0 0 1 1-1zM12 5v4M9 13h.01M15 13h.01M9 16h6M2 12v3M22 12v3",
warn:"M12 3l10 18H2zM12 10v5M12 18h.01",
ball:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8l3 2-1 4h-4l-1-4zM12 8V3M15 10l5-2M14 14l3 5M10 14l-3 5M9 10L4 8",
bolt:"M13 2L4 14h7l-1 8 9-12h-7z",
brain:"M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1",
lungs:"M12 4v9M11 8C8 8 5 12 4 17c0 3 3 3 5 1l2-3M13 8c3 0 6 4 7 9 0 3-3 3-5 1l-2-3",
ruler:"M3 17L17 3l4 4L7 21zM8 12l2 2M11 9l2 2M14 6l2 2",
clip:"M20 11l-8 8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8",
film:"M3 5h18v14H3zM7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4",
plus:"M12 5v14M5 12h14",
contrast:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18",
home:"M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6",
person:"M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 8v7M8 11h8M12 15l-3 6M12 15l3 6",
drop:"M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z",
fork:"M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2 6 0 8v10",
apple:"M12 8c-4-2-8 1-7 6s4 7 7 6c3 1 6-1 7-6s-3-8-7-6zM12 8c0-2 1-4 3-5",
star:"M12 3l2.5 6 6.5.5-5 4.3 1.6 6.4L12 16.5 6.4 20.2 8 13.8 3 9.5 9.5 9z",
square:"M4 4h16v16H4z",
key:"M14 10a4 4 0 1 0-1 2.5L21 20v-3h-3v-3h-3zM8 8h.01",
bed:"M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11h.01",
gear:"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
link:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
swap:"M4 8h15l-4-4M20 16H5l4 4",
run:"M14 4a1.5 1.5 0 1 0 .01 0M9 21l3-6-3-3 2-5 4 3 3 1M12 15l4 2v4",
flame:"M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z",
face:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 10h.01M15 10h.01M12 15v1",
thermo:"M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 9v7",
bandage:"M4 15L15 4a3.5 3.5 0 0 1 5 5L9 20a3.5 3.5 0 0 1-5-5zM9 9l6 6",
wind:"M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8",
check:"M4 12.5l5 5L20 6.5"
};
var M={" ":"book"," ":"book"," ":"book"," ":"flask"," ":"cap"," ":"trophy"," ":"dumbbell"," ":"heart","":"calc"," ":"x","":"x"," ":"pencil"," ":"trend"," ":"bars"," ":"trash","":"toolbox","":"robot"," ":"warn"," ":"ball","":"bolt"," ":"brain","":"lungs","":"ruler","":"clip","":"film"," ":"plus","":"contrast"," ":"home","":"person","":"person"," ":"drop"," ":"fork"," ":"apple","":"star"," ":"square"," ":"key","":"bed"," ":"gear","":"link","⇌":"swap"," ":"run"," ":"flame","":"face","":"thermo","":"bandage","":"wind"," ":"check","":"film","":"film"," ":"check"};
var RE=/(?:[\u2B00-\u2BFF\u2600-\u27BF\u21CC]|[\u{1F000}-\u{1FAFF}])\uFE0F?/gu;
function svg(n,ns,extra){var e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 24 24");e.setAttribute("class","ico");e.setAttribute("aria-hidden","true");var p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",P[n]||P.square);e.appendChild(p);return e}
function key(m){return m.replace(/\uFE0F/g,"")}
var busy=false;
function fix(root){
 if(busy)return;busy=true;
 try{
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),list=[],n;
 while(n=w.nextNode()){RE.lastIndex=0;if(RE.test(n.nodeValue)&&!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))list.push(n)}
 list.forEach(function(t){
 var par=t.parentNode,txt=t.nodeValue;
 if(par instanceof SVGElement&&par.nodeName.toLowerCase()==="text"){
 var m=txt.match(RE);var k=m&&M[key(m[0])];
 var x=+par.getAttribute("x")||0,y=+par.getAttribute("y")||0,fs=+par.getAttribute("font-size")||11;
 var s=svg(k||"square");s.setAttribute("x",x-fs*.95);s.setAttribute("y",y-fs*1.3);s.setAttribute("width",fs*1.9);s.setAttribute("height",fs*1.9);s.style.stroke="#101826";s.style.strokeWidth="2.2";
 par.parentNode.replaceChild(s,par);return}
 var frag=document.createDocumentFragment(),last=0,mm;RE.lastIndex=0;
 while(mm=RE.exec(txt)){frag.appendChild(document.createTextNode(txt.slice(last,mm.index)));frag.appendChild(svg(M[key(mm[0])]||"square"));last=mm.index+mm[0].length}
 frag.appendChild(document.createTextNode(txt.slice(last)));par.replaceChild(frag,t)});
 }finally{busy=false}
}
window.addEventListener("DOMContentLoaded",function(){
 fix(document.body);
 new MutationObserver(function(){fix(document.body)}).observe(document.body,{childList:true,subtree:true,characterData:true});
});
})();
