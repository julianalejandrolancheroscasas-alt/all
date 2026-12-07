(function(){
var ids=["inicio", "salones", "tipos", "nosotros", "reservaciones", "contacto"];
function go(){
  var h=(location.hash||"#inicio").slice(1);if(ids.indexOf(h)<0)h="inicio";
  ids.forEach(function(i){document.getElementById("pg-"+i).hidden=i!==h});
  document.querySelectorAll(".tabs div a").forEach(function(a){a.classList.toggle("on",a.dataset.t===h)});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",go);go();
})();
(function(){

var C={wa:"573010487465",tel:"3010487465",mail:"evoraeventos.com",dir:"call73#29a",hor:"Lunes a sábado, 9:00 a. m. – 6:00 p. m."};
document.querySelectorAll("[data-wa]").forEach(function(a){a.href="https://wa.me/"+C.wa});
document.querySelectorAll("[data-tel]").forEach(function(a){a.href="tel:"+C.tel});
document.querySelectorAll("[data-mail]").forEach(function(a){a.href="mailto:"+C.mail});
document.querySelectorAll("[data-txt=horario]").forEach(function(e){e.textContent=C.hor});
document.querySelectorAll("[data-txt=direccion]").forEach(function(e){e.textContent=C.dir});
var g=document.getElementById("calGrid"),ti=document.getElementById("calTitle"),f=document.getElementById("fecha"),sl=document.getElementById("salon_id");
if(!g)return;
var hoy=new Date();hoy.setHours(0,0,0,0);
var mes=new Date(hoy.getFullYear(),hoy.getMonth(),1),sel=null;
function p(n){return(n<10?"0":"")+n}
function pintar(){
  ti.textContent=mes.toLocaleDateString("es-CO",{month:"long",year:"numeric"});
  var h="LMXJVSD".split("").map(function(d){return '<div class="dw">'+d+'</div>'}).join("");
  var off=(mes.getDay()+6)%7,n=new Date(mes.getFullYear(),mes.getMonth()+1,0).getDate();
  for(var i=0;i<off;i++)h+="<div></div>";
  for(var d=1;d<=n;d++){
    var dt=new Date(mes.getFullYear(),mes.getMonth(),d),k=mes.getFullYear()+"-"+p(mes.getMonth()+1)+"-"+p(d),dis=dt<hoy||!sl.value;
    h+='<button type="button" class="'+(k===sel?"sel":"free")+'" data-d="'+k+'"'+(dis?" disabled":"")+'>'+d+'</button>';
  }
  g.innerHTML=h;
}
g.onclick=function(e){var b=e.target.closest("button[data-d]");if(!b)return;sel=b.dataset.d;f.value=sel;pintar()};
sl.onchange=pintar;
document.getElementById("calPrev").onclick=function(){var q=new Date(mes.getFullYear(),mes.getMonth()-1,1);if(q>=new Date(hoy.getFullYear(),hoy.getMonth(),1)){mes=q;pintar()}};
document.getElementById("calNext").onclick=function(){mes=new Date(mes.getFullYear(),mes.getMonth()+1,1);pintar()};
pintar();
})();
