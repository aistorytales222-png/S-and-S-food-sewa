// Always start at the top after a reload
if("scrollRestoration" in history) history.scrollRestoration="manual";
const nav0=performance.getEntriesByType("navigation")[0];
if(nav0 && nav0.type==="reload"){
  if(location.hash){ try{history.replaceState(null,"",location.pathname+location.search)}catch(e){location.hash=""} }
  const goTop=()=>window.scrollTo({top:0,behavior:"instant"});
  goTop();
  window.addEventListener("load",()=>setTimeout(goTop,0));
}

// Change names and prices here
const combos=[
 ["combo1000","Combo with small pizza",1000],
 ["combo1350","Family combo set",1350],
 ["night","Night combo",3000],
 ["hero","Night special platter",3600]];
const menu=[
 ["pizza","Pizza",[["Chicken pizza (small)",300],["Chicken pizza (large)",450],["Mix pizza",550],["Margarita",400]]],
 ["snacks","Snacks",[["Buff chilly",290],["Chicken chilly",330],["Chicken sadeko",300],["Chicken wings",390],["Chicken hot wings",410],["Peanut sadeko",180],["Bhatmas sadeko",170]]],
 ["momo","Momo, chowmin and rice",[["Chicken chowmin",190],["Buff chowmin",180],["Mix chowmin",250]]]];
const cart={};
const row=(n,p)=>`<div class="row"><span>${n}</span><b>Rs. ${p}</b><button class="add" aria-label="Add ${n}" onclick="add('${n}',${p})">+ Add</button></div>`;
document.getElementById("combo").innerHTML=combos.map(([i,n,p])=>`<div class="card"><img src="images/${i}.jpg" alt="${n}">${row(n,p)}</div>`).join("");
document.getElementById("list").innerHTML=menu.map(([i,t,items])=>`<h3>${t}</h3><img class="pic" src="images/${i}.jpg" alt="${t}">${items.map(x=>row(...x)).join("")}`).join("");
function add(n,p){cart[n]=cart[n]||{q:0,p};cart[n].q++;show()}
function sum(){return Object.values(cart).reduce((s,x)=>s+x.q*x.p,0)}

function show(){
 const e=Object.entries(cart);
 count.textContent=e.reduce((s,[n,x])=>s+x.q,0);
 sumText.textContent="Total: Rs. "+sum();
 items.innerHTML=e.length?e.map(([n,x])=>`<div class="ci"><span>${n}<br><small>Rs. ${x.p*x.q}</small></span><button onclick="change('${n}',-1)">−</button><b>${x.q}</b><button onclick="change('${n}',1)">+</button></div>`).join(""):"<p>Your cart is empty. Tap + Add on any food.</p>"}
function change(n,d){cart[n].q+=d;if(cart[n].q<1)delete cart[n];show()}
function clearCart(){for(const k in cart)delete cart[k];show()}
show();
function send(){window.open("https://wa.me/9779768951683?text="+encodeURIComponent("Namaste! I am "+nm.value+". "+ms.value))}
function order(){
 const lines=Object.entries(cart).map(([n,x])=>`${x.q} x ${n}`);
 const msg=lines.length?`Namaste! My order:\n${lines.join("\n")}\nTotal: Rs. ${sum()}`:"Namaste! I want to order.";
 let sent=false;
 const go=place=>{if(sent)return;sent=true;location.href="https://wa.me/9779768951683?text="+encodeURIComponent(msg+"\n"+place)};
 if(!navigator.geolocation)return go("My address: ");
 navigator.geolocation.getCurrentPosition(
  p=>go("My location: https://maps.google.com/?q="+p.coords.latitude+","+p.coords.longitude+"\nLandmark: "),
  ()=>go("My address: "),
  {enableHighAccuracy:true,timeout:10000})}
const list=a=>a.map(x=>x[0]+": Rs. "+x[1]).join("\n");
const allItems=menu.flatMap(m=>m[2]).concat(combos.map(c=>[c[1],c[2]]));
function say(t,c){const d=document.createElement("div");d.className="m "+c;d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight}
function ownerLink(){say("Sure! Tap the link below to talk with our owner or manager.","b");
 const a=document.createElement("a");a.className="m b";a.textContent="Chat with owner on WhatsApp";
 a.href="https://wa.me/9779768951683?text="+encodeURIComponent("Namaste! I want to talk with the owner or manager.");
 a.target="_blank";a.rel="noopener noreferrer";a.style.cssText="background:#25d366;color:#fff;font-weight:700";
 log.appendChild(a);log.scrollTop=log.scrollHeight}
function botOpen(){bot.hidden=!bot.hidden;if(!log.children.length)say("Namaste! Ask me about food, prices, time or delivery.","b")}
function reply(t){
 t=t.toLowerCase();
 const has=r=>r.test(t);
 if(has(/owner|manager|sahu|human|real person|talk (to|with)|complain/))return "OWNER";
 if(has(/how are (you|u)|k cha|kasto ?(cha|xa)|sanchai/))return "I am fine, thank you! How are you? What would you like to eat?";
 if(has(/\b(i am|i'm|im) (fine|good)|\bthik|ramro/))return "Great to hear! Are you hungry? Try our combo sets.";
 if(has(/who are (you|u)|your name/))return "I am the food assistant of The Restaurant.";
 if(has(/thank|dhanyabad/))return "You are welcome! Enjoy your food.";
 if(has(/\bbye\b|good ?night/))return "Goodbye! We are open till 4 AM.";
 if(has(/time|open|close|kati baje/))return "We are open from 8 PM to 4 AM.";
 if(has(/deliver/))return "Home delivery is free. Please send your address on WhatsApp.";
 if(has(/location|address|where|kaha/))return "Our location on Google Maps: https://maps.app.goo.gl/fZJZ4dw3MunjZZAt6";
 if(has(/phone|number|contact|call/))return "Call or WhatsApp 9768951683.";
 if(has(/combo|set/))return list(combos.map(c=>[c[1],c[2]]));
 if(has(/fried|rice|momo/))return "Please ask the momo and rice price on WhatsApp: 9768951683."+(has(/momo/)?" Momo is also in our combo sets.":"");
 const words=t.replace(/[^a-z ]/g," ").split(/\s+/).filter(w=>w.length>2&&!["price","rate","kati","how","much","the","paisa"].includes(w));
 const score=allItems.map(x=>[x,words.filter(w=>x[0].toLowerCase().includes(w)).length]);
 const best=Math.max(...score.map(x=>x[1]));
 if(best>0)return list(score.filter(x=>x[1]===best).map(x=>x[0]));
 if(has(/menu|food|price|khana/))return menu.map(m=>m[1].toUpperCase()+"\n"+list(m[2])).join("\n\n");
 if(has(/order/))return "Tap + Add on the food, then tap Order on WhatsApp.";
 if(has(/\b(hi|hello|hey|namaste)\b/))return "Namaste! What would you like to eat?";
 return "Sorry, I don't know that. Please WhatsApp us at 9768951683."}
function ask(t){t=t.trim();if(!t)return;say(t,"u");q.value="";setTimeout(()=>{const r=reply(t);r==="OWNER"?ownerLink():say(r,"b")},300)}