/* IMAGES DU MENU — change juste le nom du fichier ici, sans toucher au reste :
   img1.jpg = Milkshake | img2.jpg = Cheesy Fries | img3.jpg = District Classic | img5.jpg = Double Smash | img5.jpg = Crispy Chicken | img7.jpg = District Fries | img8.jpg = Hero */
/* BUN DISTRICT — script.js | Panier + filtres + WhatsApp | SANS backend */
const WHATSAPP_NUMBER = "24100000000"; // ← REMPLACE par ton vrai numéro, sans + ni espaces. Ex: "24177123456"
const PRODUCTS = [
  {id:"classic", name:"District Classic", cat:"smash", tag:"BEST-SELLER", price:4500, img:"img3.jpg", desc:"Steak smashé, cheddar fondant, salade, tomate, sauce District."},
  {id:"double", name:"Double Smash", cat:"smash", tag:"DOUBLE", price:5500, img:"img8.jpg", desc:"Double steak smashé, double cheddar, cornichons, sauce signature."},
  {id:"chicken", name:"Crispy Chicken", cat:"chicken", tag:"CROUSTILLANT", price:4000, img:"img5.jpg", desc:"Poulet croustillant doré, salade fraîche, mayo douce, pain brioché."},
  {id:"fries", name:"District Fries", cat:"accomp", tag:"CLASSIQUE", price:2500, img:"img7.jpg", desc:"Frites dorées et croustillantes, sel fin. Simples, parfaites."},
  {id:"cheesy", name:"Cheesy Fries", cat:"loaded", tag:"GOURMAND", price:3000, img:"img2.jpg", desc:"Frites, cheddar fondu, bacon croustillant, oignons verts."},
  {id:"milkshake", name:"Milkshake Vanilla", cat:"boissons", tag:"FRAIS", price:2500, img:"img1.jpg", desc:"Vanille crémeuse, chantilly, un classique qui fait du bien."},
];
const OFFERS = [
  {id:"duo", name:"Menu Duo", price:9900, desc:"2 burgers + 2 frites + 2 boissons. Parfait à deux.", detail:"2× Burger • 2× Frites • 2× Boisson"},
  {id:"family", name:"Family Box", price:18500, desc:"Le festin pour toute la famille ou toute la bande.", detail:"4× Burger • 2× Grandes frites • 4× Boisson"},
  {id:"student", name:"Offre Étudiante", price:5500, desc:"-20% sur présentation de la carte étudiante.", detail:"1× Burger • 1× Frites • 1× Boisson"},
];
const fmt = n => n.toLocaleString("fr-FR") + " FCFA";
let cart = {};
let activeFilter = "all";

function renderProducts(){
  const grid = document.getElementById("productGrid");
  const list = PRODUCTS.filter(p => activeFilter==="all" || p.cat===activeFilter);
  grid.innerHTML = list.map(p => `
    <article class="card" data-cat="${p.cat}">
      <div class="card-img"><img src="${p.img}" alt="${p.name}" onerror="this.onerror=null;this.src='img8.jpg'"><span class="card-tag">${p.tag}</span></div>
      <div class="card-body"><h3>${p.name}</h3><p>${p.desc}</p>
      <div class="card-foot"><span class="price">${fmt(p.price)}</span><button class="btn btn-orange btn-sm" onclick="addToCart('${p.id}')">Ajouter au panier +</button></div></div>
    </article>`).join("");
}
function renderOffers(){
  document.getElementById("offersGrid").innerHTML = OFFERS.map(o => `
    <article class="offer-card"><span class="badge">OFFRE</span><h3 style="margin:12px 0 4px;font-size:24px">${o.name}</h3><p>${o.desc}</p><p><small>${o.detail}</small></p><div class="big">${fmt(o.price)}</div><br><button class="btn btn-orange" onclick="addOffer('${o.id}')">Ajouter l'offre +</button></article>`).join("");
}
function addToCart(id){ const item = PRODUCTS.find(p=>p.id===id); cart[id] = cart[id] || {item, qty:0}; cart[id].qty++; updateCart(); showToast(item.name+" ajouté ✓"); }
function addOffer(id){ const o = OFFERS.find(x=>x.id===id); const item = {id:o.id, name:o.name, price:o.price, img:"img8.jpg"}; cart[id] = cart[id] || {item, qty:0}; cart[id].qty++; updateCart(); showToast(o.name+" ajouté ✓"); }
function changeQty(id, d){ if(!cart[id]) return; cart[id].qty += d; if(cart[id].qty<=0) delete cart[id]; updateCart(); }
function removeItem(id){ delete cart[id]; updateCart(); }
function cartTotal(){ return Object.values(cart).reduce((s,c)=>s + c.item.price*c.qty, 0); }
function cartCount(){ return Object.values(cart).reduce((s,c)=>s + c.qty, 0); }
function updateCart(){
  document.getElementById("cartCount").textContent = cartCount();
  document.getElementById("cartTotal").textContent = fmt(cartTotal());
  const box = document.getElementById("cartItems");
  if(!Object.keys(cart).length){ box.innerHTML = `<p class="empty">Ton panier est vide.<br>Ajoute un burger, ça commence bien. 🍔</p>`; return; }
  box.innerHTML = Object.entries(cart).map(([id,c]) => `
    <div class="cart-item"><img src="${c.item.img}" alt=""><div class="info"><strong>${c.item.name}</strong><div>${fmt(c.item.price)}</div>
    <div class="qty"><button onclick="changeQty('${id}',-1)">−</button><span>${c.qty}</span><button onclick="changeQty('${id}',1)">+</button></div></div>
    <div style="text-align:right"><strong>${fmt(c.item.price*c.qty)}</strong><br><button class="remove" onclick="removeItem('${id}')">🗑️</button></div></div>`).join("");
}
function showToast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2200); }
function openCart(){ document.getElementById("cartDrawer").classList.add("open"); document.getElementById("overlay").classList.add("show"); }
function closeCart(){ document.getElementById("cartDrawer").classList.remove("open"); document.getElementById("overlay").classList.remove("show"); }
document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
document.getElementById("overlay").addEventListener("click", closeCart);
document.getElementById("burgerBtn").addEventListener("click", ()=> document.getElementById("navLinks").classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click", ()=> document.getElementById("navLinks").classList.remove("open")));
document.getElementById("clearBtn").addEventListener("click", ()=>{ cart={}; updateCart(); });
document.getElementById("checkoutBtn").addEventListener("click", ()=>{
  if(!cartCount()){ showToast("Ton panier est vide 😅"); return; }
  let msg = "Bonjour BUN DISTRICT ! Je veux commander :\n";
  Object.values(cart).forEach(c => { msg += `- ${c.item.name} x${c.qty} = ${fmt(c.item.price*c.qty)}\n`; });
  msg += `Total : ${fmt(cartTotal())}\nMerci !`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", ()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active")); btn.classList.add("active");
  activeFilter = btn.dataset.filter; renderProducts();
}));
renderProducts(); renderOffers(); updateCart();
