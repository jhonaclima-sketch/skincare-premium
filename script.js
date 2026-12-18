
var WHATS = "5542999999999";
var PRODUCTS = [
  {id:"creme", nome:"Creme Lumière", cat:"Hidratação", preco:189.9, antigo:229.9, nota:4.9, aval:2314, img:"hero.jpg", badge:"Mais vendido",
   desc:"Nosso pote icônico: hidratação profunda de 72h com textura nuvem que derrete na pele, sem pesar e sem deixar resíduo.",
   beneficios:["Ácido hialurônico de 3 pesos moleculares","Ceramidas que reforçam a barreira da pele","Acabamento aveludado, ideal sob maquiagem"],
   uso:"Manhã e noite, após o sérum. Uma quantidade do tamanho de uma ervilha basta para rosto e pescoço."},
  {id:"serum", nome:"Sérum Vitamina C 15%", cat:"Tratamento", preco:159.9, antigo:189.9, nota:4.8, aval:1876, img:"vitamina-c.jpg", badge:"Luminosidade",
   desc:"Vitamina C estabilizada com vitamina E e ácido ferúlico para um viço de pele descansada — mesmo nos dias corridos.",
   beneficios:["Uniformiza o tom e suaviza manchas","Estimula o colágeno e a firmeza","Textura aquosa, zero pegajosa"],
   uso:"Pela manhã, 3 a 4 gotas sobre a pele limpa, antes do hidratante e do protetor solar."},
  {id:"espuma", nome:"Espuma de Limpeza Suave", cat:"Limpeza", preco:79.9, antigo:99.9, nota:4.9, aval:1543, img:"espuma.webp", badge:"",
   desc:"Espuma cremosa de aminoácidos que remove impurezas e maquiagem leve sem repuxar — a pele sai limpa e calma.",
   beneficios:["pH 5,5, respeita a barreira cutânea","Aloe vera calmante na fórmula","Rende até 3 meses de uso diário"],
   uso:"Manhã e noite, massageie sobre o rosto úmido por 60 segundos e enxágue."},
  {id:"tonico", nome:"Bruma Tônica de Chá Verde", cat:"Limpeza", preco:69.9, antigo:84.9, nota:4.7, aval:932, img:"tonico.jpg", badge:"",
   desc:"Névoa refrescante de chá verde e niacinamida que equilibra, acalma e prepara a pele para absorver os próximos passos.",
   beneficios:["Antioxidante e anti-inflamatório natural","Reduz a aparência dos poros","Perfeita para reaplicar ao longo do dia"],
   uso:"Borrife a 20 cm do rosto após a limpeza, ou sobre a maquiagem para revitalizar."},
  {id:"mascara", nome:"Máscara Noturna Regeneradora", cat:"Tratamento", preco:129.9, antigo:149.9, nota:4.9, aval:1208, img:"mascara.jpg", badge:"Novo",
   desc:"Você dorme, ela trabalha: máscara em gel-creme com pantenol e esqualano para acordar com a pele refeita.",
   beneficios:["Regeneração intensiva durante o sono","Calma vermelhidões e sensibilidades","Não transfere para o travesseiro"],
   uso:"2 a 3 noites por semana, como último passo do ritual. Enxágue ao acordar."},
  {id:"protetor", nome:"Protetor Solar FPS 50 Toque Seco", cat:"Proteção", preco:99.9, antigo:119.9, nota:4.8, aval:2041, img:"protetor.jpg", badge:"FPS 50",
   desc:"Proteção alta UVA/UVB com toque seco de verdade: nada de brilho, nada de resíduo branco, em todos os tons de pele.",
   beneficios:["FPS 50 com proteção UVA reforçada","Controla a oleosidade por até 8h","Resistente à água e ao suor"],
   uso:"Último passo da manhã, quantidade equivalente a dois dedos. Reaplique a cada 2h de exposição."},
  {id:"oleo", nome:"Óleo Facial de Rosa Mosqueta", cat:"Tratamento", preco:119.9, antigo:139.9, nota:4.8, aval:1105, img:"oleo.webp", badge:"",
   desc:"Óleo seco prensado a frio, rico em ômega 3 e 6, para nutrir, suavizar marcas e devolver o brilho saudável.",
   beneficios:["Ajuda a suavizar cicatrizes e manchas","Nutrição profunda sem obstruir poros","Absorção rápida, acabamento seco"],
   uso:"À noite, 2 a 3 gotas pressionadas sobre a pele, após o hidratante."},
  {id:"olhos", nome:"Creme para Olhos Despertar", cat:"Hidratação", preco:109.9, antigo:129.9, nota:4.7, aval:764, img:"olhos.jpg", badge:"",
   desc:"Cafeína e peptídeos para desinchar, iluminar e suavizar linhas finas da área mais delicada do rosto.",
   beneficios:["Reduz bolsas e olheiras","Hidrata sem irritar os olhos","Aplicador frio de efeito imediato"],
   uso:"Manhã e noite, com toques leves do dedo anelar ao redor dos olhos."}
];
var byId = {}; PRODUCTS.forEach(function(p){ byId[p.id]=p; });
function money(v){ return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}); }
function stars(nota,aval){ return "★★★★★ <span>"+nota.toFixed(1).replace(".",",")+" ("+aval.toLocaleString("pt-BR")+")</span>"; }

/* marquee */
(function(){
  var items=["Hidratação 72h","Vitamina C 15%","Vegano & cruelty-free","Testado dermatologicamente","Refil inteligente","Frete grátis acima de R$ 199"];
  var html = items.concat(items).map(function(i){return "<span>"+i+" ✦</span>";}).join("");
  document.getElementById("marquee").innerHTML = html;
})();

/* shop */
var filter="Todos", query="", sort="rel";
var cats=["Todos","Limpeza","Tratamento","Hidratação","Proteção"];
var filtersEl=document.getElementById("filters");
filtersEl.innerHTML=cats.map(function(c){return '<button class="filter-btn'+(c==="Todos"?" active":"")+'" data-cat="'+c+'">'+c+"</button>";}).join("");
filtersEl.addEventListener("click",function(e){
  var b=e.target.closest("[data-cat]"); if(!b) return;
  filter=b.dataset.cat;
  filtersEl.querySelectorAll(".filter-btn").forEach(function(x){x.classList.toggle("active",x===b);});
  renderShop();
});
document.getElementById("search").addEventListener("input",function(e){query=e.target.value.toLowerCase();renderShop();});
document.getElementById("sort").addEventListener("change",function(e){sort=e.target.value;renderShop();});

function renderShop(){
  var list=PRODUCTS.filter(function(p){
    return (filter==="Todos"||p.cat===filter) && (p.nome+" "+p.cat+" "+p.desc).toLowerCase().indexOf(query)>-1;
  });
  if(sort==="menor") list.sort(function(a,b){return a.preco-b.preco;});
  if(sort==="maior") list.sort(function(a,b){return b.preco-a.preco;});
  if(sort==="nota") list.sort(function(a,b){return b.nota-a.nota;});
  var grid=document.getElementById("grid");
  if(!list.length){ grid.innerHTML='<div class="empty">Nenhum produto encontrado. Tente outra busca ou categoria.</div>'; return; }
  grid.innerHTML=list.map(function(p){
    return '<article class="card reveal in">'
      +'<button class="card-img" data-detail="'+p.id+'" aria-label="Ver detalhes de '+p.nome+'"><img src="'+p.img+'" alt="'+p.nome+'" loading="lazy">'
      +(p.badge?'<span class="badge">'+p.badge+"</span>":"")+"</button>"
      +'<div class="card-body"><span class="card-cat">'+p.cat+"</span><h3>"+p.nome+"</h3>"
      +'<div class="stars">'+stars(p.nota,p.aval)+"</div><p>"+p.desc+"</p>"
      +'<div class="price-row"><span class="price">'+money(p.preco)+'</span><span class="old">'+money(p.antigo)+"</span></div>"
      +'<div class="install">ou 6x de '+money(p.preco/6)+" sem juros</div>"
      +'<div class="card-actions"><button class="add-btn" data-add="'+p.id+'">Adicionar</button>'
      +'<button class="detail-btn" data-detail="'+p.id+'">Detalhes</button></div></div></article>';
  }).join("");
}
renderShop();

/* ingredients */
var ING=[
 {nome:"Aloe vera", sub:"calma e hidratação", img:"aloe.jpg",
  texto:"<b>Aloe vera orgânica</b> — o gel da folha acalma vermelhidões, refresca e entrega hidratação leve que a pele absorve na hora. É a base calmante da Espuma de Limpeza e da Máscara Noturna."},
 {nome:"Vitamina C 15%", sub:"luminosidade e tom uniforme", img:"vitamina-c.jpg",
  texto:"<b>Vitamina C estabilizada a 15%</b> — na concentração que a ciência recomenda para resultados visíveis sem irritação: mais viço, tom uniforme e estímulo de colágeno, potencializada por vitamina E e ácido ferúlico."},
 {nome:"Rosa mosqueta", sub:"regeneração e nutrição", img:"rosa.jpg",
  texto:"<b>Óleo de rosa mosqueta prensado a frio</b> — rico em ômega 3 e 6 e vitamina A natural, ajuda a suavizar marcas, cicatrizes e linhas, devolvendo elasticidade à pele enquanto você dorme."},
 {nome:"Chá verde", sub:"antioxidante e equilíbrio", img:"cha-verde.jpg",
  texto:"<b>Extrato de chá verde</b> — antioxidante poderoso que protege contra poluição e radicais livres, equilibra a oleosidade e acalma peles sensíveis. Estrela da nossa Bruma Tônica."}
];
var ingTabs=document.getElementById("ingTabs");
ingTabs.innerHTML=ING.map(function(g,i){
  return '<button class="ing-tab'+(i===0?" active":"")+'" data-ing="'+i+'"><b>'+g.nome+"</b><span>"+g.sub+"</span></button>";
}).join("");
function setIng(i){
  var g=ING[i], img=document.getElementById("ingImg");
  img.style.opacity=0;
  setTimeout(function(){ img.src=g.img; img.alt=g.nome; img.style.opacity=1; },200);
  document.getElementById("ingDetail").innerHTML=g.texto;
  ingTabs.querySelectorAll(".ing-tab").forEach(function(x,j){x.classList.toggle("active",j===i);});
}
document.getElementById("ingDetail").innerHTML=ING[0].texto;
ingTabs.addEventListener("click",function(e){ var b=e.target.closest("[data-ing]"); if(b) setIng(+b.dataset.ing); });

/* ritual builder */
var ritual={pele:"mista",objetivo:"hidratacao",momento:"manha"};
var ritualItems=[];
function buildRitual(){
  var steps=[];
  steps.push({id:"espuma",txt:"Limpeza suave, sem repuxar"});
  steps.push({id:"tonico",txt:"Equilibra e prepara a pele"});
  if(ritual.momento==="manha"){
    steps.push({id:"serum",txt:"Luminosidade e proteção antioxidante"});
    steps.push({id:"olhos",txt:"Desperta o olhar"});
    steps.push({id:"creme",txt:"Hidratação que dura o dia todo"});
    steps.push({id:"protetor",txt:"O passo que protege todos os outros"});
  }else{
    if(ritual.objetivo==="firmeza"||ritual.objetivo==="luminosidade") steps.push({id:"serum",txt:"Tratamento concentrado da noite"});
    steps.push({id:"olhos",txt:"Cuidado da área delicada"});
    steps.push({id:"creme",txt:"Selagem da hidratação"});
    if(ritual.pele==="seca"||ritual.objetivo==="hidratacao") steps.push({id:"oleo",txt:"Nutrição extra para pele seca"});
    if(ritual.objetivo==="calma"||ritual.pele==="sensivel") steps.push({id:"mascara",txt:"Calma profunda 2–3x por semana"});
    else if(ritual.objetivo==="firmeza") steps.push({id:"mascara",txt:"Regeneração intensiva 2–3x por semana"});
  }
  if(ritual.pele==="oleosa"&&ritual.momento==="noite"&&ritual.objetivo==="hidratacao"){
    steps=steps.filter(function(s){return s.id!=="oleo";});
  }
  ritualItems=steps.map(function(s){return s.id;});
  var total=0;
  document.getElementById("steps").innerHTML=steps.map(function(s,i){
    var p=byId[s.id]; total+=p.preco;
    return '<div class="step"><span class="step-num">'+(i+1)+'</span><img src="'+p.img+'" alt="'+p.nome+'"><div><b>'+p.nome+"</b><span>"+s.txt+'</span></div><span class="sp">'+money(p.preco)+"</span></div>";
  }).join("");
  document.getElementById("ritualTotal").textContent=money(total);
}
document.querySelectorAll("[data-group]").forEach(function(group){
  group.addEventListener("click",function(e){
    var b=e.target.closest(".choice"); if(!b) return;
    group.querySelectorAll(".choice").forEach(function(x){x.classList.toggle("active",x===b);});
    ritual[group.dataset.group]=b.dataset.val;
    buildRitual();
  });
});
buildRitual();
document.getElementById("addRitual").addEventListener("click",function(){
  ritualItems.forEach(function(id){ addToCart(id,1,true); });
  toast("Ritual completo adicionado à sacola ✦");
  openCart();
});

/* cart */
var cart={}, couponApplied=false;
function cartCount(){ return Object.values(cart).reduce(function(a,b){return a+b;},0); }
function cartSubtotal(){ return Object.keys(cart).reduce(function(s,id){return s+byId[id].preco*cart[id];},0); }
function addToCart(id,qty,silent){
  cart[id]=(cart[id]||0)+(qty||1);
  renderCart();
  if(!silent) toast(byId[id].nome+" adicionado à sacola ✦");
}
function renderCart(){
  document.getElementById("cartCount").textContent=cartCount();
  var box=document.getElementById("cartItems"), ids=Object.keys(cart);
  if(!ids.length){
    box.innerHTML='<div class="cart-empty">Sua sacola está vazia.<br>Que tal começar pelo Creme Lumière?</div>';
  }else{
    box.innerHTML=ids.map(function(id){
      var p=byId[id];
      return '<div class="cart-item"><img src="'+p.img+'" alt="'+p.nome+'"><div><b>'+p.nome+"</b><small>"+money(p.preco)+' cada</small>'
        +'<div class="qty"><button data-dec="'+id+'" aria-label="Diminuir">−</button><b>'+cart[id]+'</b><button data-inc="'+id+'" aria-label="Aumentar">+</button>'
        +'<button class="remove" data-rem="'+id+'">remover</button></div></div><b>'+money(p.preco*cart[id])+"</b></div>";
    }).join("");
  }
  var sub=cartSubtotal(), disc=couponApplied?sub*0.10:0;
  var ship=sub===0?0:((sub-disc)>=199?0:19.9);
  document.getElementById("subTotal").textContent=money(sub);
  document.getElementById("discRow").style.display=disc?"flex":"none";
  document.getElementById("discVal").textContent="− "+money(disc);
  document.getElementById("shipVal").textContent=sub===0?"—":(ship===0?"Grátis":money(ship));
  document.getElementById("grandTotal").textContent=money(sub-disc+ship);
  var falta=199-(sub-disc);
  document.getElementById("shipMsg").innerHTML=sub===0
    ? "Frete grátis em compras acima de <b>R$ 199</b>"
    : (falta>0 ? "Faltam <b>"+money(falta)+"</b> para frete grátis" : "🎉 Você ganhou <b>frete grátis</b>!");
  document.getElementById("shipFill").style.width=Math.min(100,Math.max(0,(sub-disc)/199*100))+"%";
}
renderCart();
document.getElementById("cartItems").addEventListener("click",function(e){
  var inc=e.target.closest("[data-inc]"),dec=e.target.closest("[data-dec]"),rem=e.target.closest("[data-rem]");
  if(inc) cart[inc.dataset.inc]++;
  if(dec){ cart[dec.dataset.dec]--; if(cart[dec.dataset.dec]<=0) delete cart[dec.dataset.dec]; }
  if(rem) delete cart[rem.dataset.rem];
  if(inc||dec||rem) renderCart();
});
document.getElementById("applyCoupon").addEventListener("click",function(){
  var code=document.getElementById("coupon").value.trim().toUpperCase();
  if(code==="VELUNA10"){ couponApplied=true; toast("Cupom aplicado: 10% OFF ✦"); }
  else { couponApplied=false; toast("Cupom não reconhecido. Tente VELUNA10."); }
  renderCart();
});
document.getElementById("checkout").addEventListener("click",function(){
  var ids=Object.keys(cart);
  if(!ids.length){ toast("Sua sacola está vazia — adicione um produto primeiro."); return; }
  var lines=ids.map(function(id){ return "• "+cart[id]+"x "+byId[id].nome+" — "+money(byId[id].preco*cart[id]); });
  var sub=cartSubtotal(), disc=couponApplied?sub*0.10:0, ship=(sub-disc)>=199?0:19.9;
  var msg="Olá, VELUNA! Quero finalizar meu pedido:\n\n"+lines.join("\n")
    +(disc?"\nCupom VELUNA10: − "+money(disc):"")
    +"\nFrete: "+(ship===0?"grátis":money(ship))
    +"\nTotal: "+money(sub-disc+ship)+"\n\nMeu nome é: \nCidade/UF: ";
  window.open("https://wa.me/"+WHATS+"?text="+encodeURIComponent(msg),"_blank");
});

/* drawer + modal */
var overlay=document.getElementById("overlay"), drawer=document.getElementById("drawer"), modal=document.getElementById("modal");
function openCart(){ drawer.classList.add("open"); overlay.classList.add("open"); }
function closeAll(){ drawer.classList.remove("open"); modal.classList.remove("open"); overlay.classList.remove("open"); }
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeAll);
document.getElementById("closeModal").addEventListener("click",closeAll);
overlay.addEventListener("click",closeAll);
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeAll(); });

var modalId=null, modalQty=1;
function openModal(id){
  var p=byId[id]; modalId=id; modalQty=1;
  document.getElementById("mImg").src=p.img; document.getElementById("mImg").alt=p.nome;
  document.getElementById("mCat").textContent=p.cat;
  document.getElementById("mName").textContent=p.nome;
  document.getElementById("mStars").innerHTML=stars(p.nota,p.aval);
  document.getElementById("mDesc").textContent=p.desc;
  document.getElementById("mBenefits").innerHTML=p.beneficios.map(function(b){return "<li>"+b+"</li>";}).join("");
  document.getElementById("mUse").textContent=p.uso;
  document.getElementById("mPrice").textContent=money(p.preco);
  document.getElementById("mOld").textContent=money(p.antigo);
  document.getElementById("mInstall").textContent="ou 6x de "+money(p.preco/6)+" sem juros · Pix com 5% OFF";
  document.getElementById("mQty").textContent=modalQty;
  modal.classList.add("open"); overlay.classList.add("open");
}
document.getElementById("mMinus").addEventListener("click",function(){ modalQty=Math.max(1,modalQty-1); document.getElementById("mQty").textContent=modalQty; });
document.getElementById("mPlus").addEventListener("click",function(){ modalQty++; document.getElementById("mQty").textContent=modalQty; });
document.getElementById("mAdd").addEventListener("click",function(){ addToCart(modalId,modalQty); closeAll(); openCart(); });

document.body.addEventListener("click",function(e){
  var add=e.target.closest("[data-add]"), det=e.target.closest("[data-detail]");
  if(add) addToCart(add.dataset.add,1);
  else if(det) openModal(det.dataset.detail);
});

/* testimonials */
var TESTI=[
 {t:"“Eu já tinha desistido de creme caro que não faz nada. Em três semanas com o ritual VELUNA, minha pele acordava macia de verdade — virou meu momento favorito do dia.”",w:"Mariana C. · Curitiba/PR"},
 {t:"“A textura do Creme Lumière é surreal: parece nuvem, absorve na hora e a maquiagem fica linda por cima. Já estou no segundo pote, agora de refil.”",w:"Beatriz L. · Ponta Grossa/PR"},
 {t:"“Pele sensível aqui: tudo ardia. A bruma de chá verde e a máscara noturna acalmaram minha vermelhidão como nenhum produto tinha feito.”",w:"Fernanda A. · São Paulo/SP"}
];
var testiIdx=0, testiTimer;
var dotsEl=document.getElementById("testiDots");
dotsEl.innerHTML=TESTI.map(function(_,i){return '<button class="dot'+(i===0?" active":"")+'" data-t="'+i+'" aria-label="Depoimento '+(i+1)+'">'+(i+1)+"</button>";}).join("");
function setTesti(i){
  testiIdx=i;
  document.getElementById("testiText").textContent=TESTI[i].t;
  document.getElementById("testiWho").textContent=TESTI[i].w;
  dotsEl.querySelectorAll(".dot").forEach(function(d,j){d.classList.toggle("active",j===i);});
}
setTesti(0);
function autoTesti(){ clearInterval(testiTimer); testiTimer=setInterval(function(){ setTesti((testiIdx+1)%TESTI.length); },6000); }
autoTesti();
dotsEl.addEventListener("click",function(e){ var b=e.target.closest("[data-t]"); if(b){ setTesti(+b.dataset.t); autoTesti(); } });

/* toast + newsletter + menu */
var toastTimer;
function toast(msg){
  var t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(function(){t.classList.remove("show");},3200);
}
document.getElementById("newsletter").addEventListener("submit",function(e){
  e.preventDefault(); toast("Inscrição confirmada! Bem-vinda ao ritual VELUNA ✦"); e.target.reset();
});
var mm=document.getElementById("mobileMenu");
document.getElementById("burger").addEventListener("click",function(){ mm.classList.toggle("open"); });
mm.addEventListener("click",function(){ mm.classList.remove("open"); });

/* reveal + counters */
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll("[data-count]").forEach(runCount);
    if(en.target.dataset && en.target.dataset.count) runCount(en.target);
    io.unobserve(en.target);
  });
},{threshold:.18});
document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
document.querySelectorAll("[data-count]").forEach(function(el){ io.observe(el.parentElement||el); });
function runCount(el){
  if(el.dataset.done) return; el.dataset.done=1;
  var target=+el.dataset.count, start=null;
  function tick(ts){
    if(!start) start=ts;
    var p=Math.min(1,(ts-start)/1400);
    el.textContent=Math.round(target*(1-Math.pow(1-p,3)));
    if(p<1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* hero parallax */
var heroImg=document.getElementById("heroImg");
window.addEventListener("scroll",function(){
  var y=window.scrollY;
  if(y<900) heroImg.style.transform="scale(1.08) translateY("+(y*0.05)+"px)";
},{passive:true});

/* === scroll jar experience === */
var jarSection=document.getElementById("experiencia");
var lid=document.getElementById("jarLid"), cream=document.getElementById("jarCream"), jarWrap=document.getElementById("jarWrap");
var orbs=document.querySelectorAll("[data-orb]");
var jarTitle=document.getElementById("jarTitle"), jarText=document.getElementById("jarText");
var STAGES=[
 {until:.22,t:"Um pote. Um ritual.",x:"Role a página e veja o Creme Lumière se abrir diante de você."},
 {until:.48,t:"A tampa levanta…",x:"E revela a textura nuvem: densa no pote, leve como ar sobre a pele."},
 {until:.78,t:"Os ingredientes ganham vida",x:"Aloe vera, vitamina C, rosa mosqueta e chá verde — cada ativo com nome, função e origem."},
 {until:1.01,t:"Sinta antes de comprar",x:"É assim que a VELUNA quer que você conheça cada produto: de perto, sem pressa. Pronta para o seu ritual?"}
];
var orbDirs=[[-1,-1],[1,-1],[-1,1],[1,1]];
function clamp01(v){ return Math.max(0,Math.min(1,v)); }
function ease(v){ return 1-Math.pow(1-v,3); }
function updateJar(){
  var rect=jarSection.getBoundingClientRect();
  var total=jarSection.offsetHeight-window.innerHeight;
  var p=clamp01(-rect.top/total);
  var open=ease(clamp01((p-.12)/.38));           /* lid opening */
  var revealP=ease(clamp01((p-.42)/.4));        /* ingredients */
  lid.style.transform="translateY("+(-190*open)+"px) rotate("+(-16*open)+"deg)";
  lid.style.opacity=1-open*.15;
  cream.style.opacity=open;
  cream.style.transform="scale("+(.7+.3*open)+") translateY("+(-6*open)+"px)";
  jarWrap.style.transform="scale("+(1+.06*p)+") translateY("+(30*open-10*p)+"px)";
  orbs.forEach(function(orb,i){
    var d=orbDirs[i];
    var drift=Math.sin(Date.now()/1400+i*1.7)*7;
    orb.style.opacity=revealP;
    orb.style.transform="translate("+(d[0]*(1-revealP)*-70)+"px,"+(d[1]*(1-revealP)*-50+drift*revealP)+"px) scale("+(.6+.4*revealP)+")";
  });
  document.getElementById("jarProgress").style.width=(p*100)+"%";
  document.querySelector(".jar-hint").style.opacity=Math.max(0,1-p*3.5);
  for(var i=0;i<STAGES.length;i++){
    if(p<STAGES[i].until){
      if(jarTitle.textContent!==STAGES[i].t){ jarTitle.textContent=STAGES[i].t; jarText.textContent=STAGES[i].x; }
      break;
    }
  }
}
var jarTicking=false;
function jarLoop(){
  var rect=jarSection.getBoundingClientRect();
  if(rect.bottom>0&&rect.top<window.innerHeight) updateJar();
  requestAnimationFrame(jarLoop);
}
requestAnimationFrame(jarLoop);
updateJar();
