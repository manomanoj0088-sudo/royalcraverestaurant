/* ================================================================
   ROYAL CRAVE RESTAURANT — main.js
   ================================================================ */
'use strict';

/* ── 1. DATA ─────────────────────────────────────────────────── */
const CARD_COLORS = ['fc-olive','fc-amber','fc-teal','fc-brown'];
const VEG_CATS    = ['veg','drinks','dessert'];

const MENU_DB = [
  { catKey:'nonveg', catLabel:'Non-Veg', icon:'🍗', subtitle:'Juicy & spice-loaded favourites', items:[
    {id:0,  sub:'Chicken', nm:'Biryani',      p:349,op:399,r:4.5,img:'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=80',d:'Aromatic basmati rice with tender chicken, whole spices & caramelized onions...'},
    {id:1,  sub:'Chicken', nm:'Tandoori',     p:279,op:300,r:4.5,img:'https://www.teaforturmeric.com/wp-content/uploads/2024/09/Tandoori-Chicken-Recipe.jpg',d:'Smoky, tender chicken marinated in yogurt and spices, cooked in a tandoor oven...'},
    {id:2,  sub:'Kadai',   nm:'Chicken',      p:169,op:210,r:4.5,img:'https://images.unsplash.com/photo-1545247181-516773cae754?w=600&q=80',d:'Rich gravy, spicy tender chicken & a burst of spices in traditional kadai style...'},
    {id:3,  sub:'Chilli',  nm:'Chicken Gravy',p:129,op:169,r:4.5,img:'https://b.zmtcdn.com/data/dish_photos/c71/08ac37116e58c69eb45e193e65876c71.jpg',d:'Crispy chicken tossed in a bold Indo-Chinese sauce with bell peppers & onions...'},
    {id:4,  sub:'Mutton',  nm:'Rogan Josh',   p:449,op:499,r:4.7,img:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgpvrhP0XQkWl_0Ti2TRumM5D9HKUFLvUeTmvgFqingINqgmu7JqifyCsWyrz3NCUAg-YuqqJ6xPPlp0vpyKyg5C1iXgPrpzpJeptWQWZrfPoeUBQkFmjYeRUuDfUVcgqu9ugI8B5HxmS8/s1600/Mutton+Rogan+Josh+Recipe.JPG',d:'Slow-cooked mutton in a rich Kashmiri gravy with vibrant whole spices...'},
    {id:5,  sub:'Fish',    nm:'Tikka',        p:379,op:429,r:4.4,img:'https://thecurryculture.ca/wp-content/uploads/2020/12/Achari-Fish-tikka.jpg',d:'Marinated fish fillets grilled on skewers with tangy chaat masala...'},
  ]},
  { catKey:'veg', catLabel:'Veg', icon:'🥗', subtitle:'Fresh & flavourful vegetarian dishes', items:[
    {id:10,sub:'Paneer',nm:'Tikka',  p:199,op:249,r:4.8,img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80',d:'Cottage cheese marinated in yogurt & spices, grilled to smoky perfection...'},
    {id:11,sub:'Dal',   nm:'Makhani',p:179,op:219,r:4.6,img:'https://sinfullyspicy.com/wp-content/uploads/2015/03/4-1.jpg',d:'Slow-cooked black lentils in a velvety butter-cream sauce...'},
    {id:12,sub:'Veg',   nm:'Biryani',p:229,op:269,r:4.4,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80',d:'Fragrant basmati rice layered with seasonal vegetables & saffron...'},
    {id:13,sub:'Palak', nm:'Paneer', p:189,op:229,r:4.5,img:'https://static01.nyt.com/images/2024/05/24/multimedia/s-palak-paneer-mvpg/s-palak-paneer-mvpg-jumbo.jpg',d:'Creamed spinach with soft paneer cubes, garlic, and mild spices...'},
    {id:14,sub:'Aloo',  nm:'Gobi',   p:149,op:179,r:4.3,img:'https://yummlyeasy.com/wp-content/uploads/2024/12/Aloo-Gobi-Recipe.webp',d:'Classic dry sabzi with potatoes & cauliflower, tempered with cumin...'},
    {id:15,sub:'Chole', nm:'Bhature',p:169,op:199,r:4.7,img:'http://ganeshaeksanskriti.com/cdn/shop/products/chole-bhature30-7-6387f_be968a67-b53a-4178-9cad-27cd875fc27d.jpg?v=1701425739',d:'Spiced chickpea curry served with fluffy deep-fried bhature bread...'},
  ]},
  { catKey:'drinks', catLabel:'Drinks', icon:'🥤', subtitle:'Refreshing Indian sips & coolers', items:[
    {id:20,sub:'Mango', nm:'Lassi',  p:89, op:109,r:4.8,img:'https://www.cookwithmanali.com/wp-content/uploads/2017/05/Best-Mango-Mango-Lassi-Recipe.jpg',d:'Thick chilled yogurt blended with ripe Alphonso mangoes...'},
    {id:21,sub:'Masala',nm:'Chai',   p:49, op:69, r:4.9,img:'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80',d:'Spiced Indian tea brewed with ginger, cardamom & fresh milk...'},
    {id:22,sub:'Rose',  nm:'Sherbet',p:69, op:89, r:4.5,img:'https://www.cookwithkushi.com/wp-content/uploads/2024/04/rose_sabudana_jelly_sharbat_recipe-1118x1536.jpg',d:'Chilled rose-flavored syrup with a hint of kewra water...'},
    {id:23,sub:'Lime',  nm:'Soda',   p:59, op:79, r:4.6,img:'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80',d:'Zesty lime squeezed over sparkling soda with a salted rim...'},
    {id:24,sub:'Sweet', nm:'Thandai',p:99, op:129,r:4.7,img:'https://static.tnn.in/photo/msid-108643377/108643377.jpg',d:'Traditional milk drink infused with almonds, fennel & rose petals...'},
    {id:25,sub:'Aam',   nm:'Panna',  p:69, op:89, r:4.5,img:'https://www.kuchpakrahahai.in/wp-content/uploads/2015/05/Aam-Panna-Raw-Mango-Recipe.jpg',d:'Tangy raw mango drink with cumin, mint & black salt...'},
  ]},
  { catKey:'dessert', catLabel:'Desserts', icon:'🍮', subtitle:'Sweet endings to a royal meal', items:[
    {id:30,sub:'Gulab', nm:'Jamun',  p:129,op:159,r:4.9,img:'https://static.vecteezy.com/system/resources/previews/037/975/868/large_2x/ai-generated-gulab-jamun-a-popular-indian-sweet-gulab-jamun-is-made-from-khoya-reduced-milk-solids-and-deep-fried-then-soaked-in-a-sugary-syrup-flavored-with-rosewater-and-cardamom-free-photo.jpg',d:'Soft dumplings soaked in rose-water sugar syrup, served warm...'},
    {id:31,sub:'Ras',   nm:'malai',  p:149,op:179,r:4.8,img:'https://platinitwithwendy.com/wp-content/uploads/2023/03/DSC_0355-1320x900.jpeg',d:'Soft chenna patties soaked in sweetened saffron milk with pistachios...'},
    {id:32,sub:'Rice',  nm:'Kheer',  p:109,op:139,r:4.7,img:'https://www.tastingtable.com/img/gallery/kheer-the-creamy-indian-rice-pudding-youll-soon-be-craving/l-intro-1741714677.jpg',d:'Creamy rice pudding with cardamom, saffron strands & dry fruits...'},
    {id:33,sub:'Gajar', nm:'Halwa',  p:119,op:149,r:4.6,img:'https://www.vidhyashomecooking.com/wp-content/uploads/2023/01/CarrotHalwaRecipe.jpg',d:'Slow-cooked carrot halwa with ghee, milk, sugar & cardamom...'},
    {id:34,sub:'Pista', nm:'Kulfi',  p:99, op:129,r:4.8,img:'https://wallpaperaccess.com/full/9532374.jpg',d:'Traditional Indian ice cream in pistachio & rose flavors...'},
    {id:35,sub:'Crispy',nm:'Jalebi', p:89, op:119,r:4.7,img:'https://www.cookwithmanali.com/wp-content/uploads/2016/10/Thin-Crispy-Homemade-Jalebi.jpg',d:'Crispy fried spirals soaked in sugar syrup, served piping hot...'},
  ]},
];

const BY_ID = {};
MENU_DB.forEach(cat => cat.items.forEach(it => {
  BY_ID[it.id] = { ...it, fullName: it.sub+' '+it.nm, isVeg: VEG_CATS.includes(cat.catKey) };
}));

/* ── 2. STATE ────────────────────────────────────────────────── */
let cart = {}, hIdx = 0, selPay = 'upi', orderInfo = {}, heroTimer = null;
const HERO_TOTAL = 3;

/* ── 3. HERO ─────────────────────────────────────────────────── */
function initHero() {
  const wrap = document.getElementById('heroDots');
  if (!wrap) return;
  for (let i = 0; i < HERO_TOTAL; i++) {
    const d = document.createElement('button');
    d.className = 'dot' + (i===0?' on':'');
    d.setAttribute('aria-label','Slide '+(i+1));
    d.addEventListener('click', () => goHero(i));
    wrap.appendChild(d);
  }
  startTimer();
}
function startTimer() { clearInterval(heroTimer); heroTimer = setInterval(()=>slideHero(1),5000); }
function slideHero(dir) { goHero((hIdx+dir+HERO_TOTAL)%HERO_TOTAL); }
function goHero(i) {
  hIdx=i;
  const t = document.getElementById('heroTrack');
  if (t) t.style.transform = `translateX(-${i*100}%)`;
  document.querySelectorAll('.dot').forEach((d,j)=>d.classList.toggle('on',j===i));
  startTimer();
}
function quickAdd(id)   { addToCart(id); openCart(); }
function scrollToMenu() { const m=document.getElementById('menu'); if(m) m.scrollIntoView({behavior:'smooth'}); }

/* ── 4. MENU RENDERER ───────────────────────────────────────── */
function renderMenu() {
  const root = document.getElementById('menuRoot');
  if (!root) return;
  root.innerHTML = MENU_DB.map((cat,ci) => `
    <div class="cat-block">
      <div class="cat-hd">
        <div class="cat-icon-pill ${cat.catKey}">${cat.icon}</div>
        <div class="cat-label-wrap">
          <h3>${cat.catLabel}</h3><span>${cat.subtitle}</span>
        </div>
      </div>
      <div class="row-wrap">
        <button class="snav l" onclick="scrollRow(${ci},-1)">&#8249;</button>
        <div class="item-row no-scroll-bar" id="row${ci}">
          ${cat.items.map((it,ii)=>buildCard(it,ci,ii)).join('')}
        </div>
        <button class="snav r" onclick="scrollRow(${ci},1)">&#8250;</button>
      </div>
    </div>`).join('');
}
function buildCard(it,ci,ii) {
  const clr   = CARD_COLORS[(ci*2+ii)%CARD_COLORS.length];
  const qty   = cart[it.id]?cart[it.id].qty:0;
  const full  = BY_ID[it.id];
  const isVeg = full?full.isVeg:false;
  const stars = '★'.repeat(Math.floor(it.r))+(it.r%1>=.5?'½':'');
  const action = qty>0
    ? `<div class="fc-qty">
         <button class="fqb" onclick="chQty(${it.id},-1)">&#8722;</button>
         <span class="fqn">${qty}</span>
         <button class="fqb" onclick="chQty(${it.id},1)">+</button>
       </div>`
    : `<button class="fc-add" onclick="addToCart(${it.id})">ADD TO CART</button>`;
  return `<article class="fcard ${clr}" id="fc${it.id}">
    <div class="fc-img">
      <img src="${it.img}" alt="${it.sub} ${it.nm}" loading="lazy">
      <div class="price-circle">
        <span class="pclbl">PRICE</span>
        <span class="pcnow">&#x20B9;${it.p}</span>
        <span class="pcold">&#x20B9;${it.op}</span>
      </div>
      <div class="veg-dot ${isVeg?'veg':'nveg'}">&#9679;</div>
    </div>
    <div class="fc-body">
      <div class="fc-sub">${it.sub}</div>
      <div class="fc-name">${it.nm}</div>
      <div class="fc-stars"><span class="s">${stars}</span><span>${it.r}</span></div>
      <div class="fc-desc">${it.d}</div>
      <div class="fc-divider"></div>
      ${action}
    </div>
  </article>`;
}
function scrollRow(ci,dir) { const r=document.getElementById('row'+ci); if(r) r.scrollBy({left:dir*310,behavior:'smooth'}); }

/* ── 5. CART ─────────────────────────────────────────────────── */
function addToCart(id) {
  const it=BY_ID[id]; if(!it) return;
  if(!cart[id]) cart[id]={...it,qty:0};
  cart[id].qty++;
  syncAll();
  showToast(it.fullName+' added!','🛒');
}
function chQty(id,delta) {
  if(!cart[id]) return;
  cart[id].qty+=delta;
  if(cart[id].qty<=0) delete cart[id];
  syncAll();
}
function getTotal() { return Object.values(cart).reduce((s,i)=>s+i.qty*i.p,0); }
function getCount() { return Object.values(cart).reduce((s,i)=>s+i.qty,0); }

function syncAll() {
  /* badge */
  const cnt=getCount(), badge=document.getElementById('cartCount');
  if(badge){ badge.textContent=cnt; badge.classList.toggle('show',cnt>0); }
  /* totals */
  const fmt='₹'+getTotal().toLocaleString('en-IN');
  ['totEl','totEl2'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=fmt;});
  /* cart list */
  const cb=document.getElementById('cBody');
  if(cb){
    const items=Object.values(cart);
    cb.innerHTML = items.length===0
      ? `<div class="empty-cart"><div class="ei">🍽️</div><p>Your cart is empty.<br>Add something delicious!</p></div>`
      : items.map(it=>`
          <div class="ci">
            <img class="ci-img" src="${it.img}" alt="${it.fullName}">
            <div class="ci-det">
              <div class="ci-nm">${it.fullName}</div>
              <div class="ci-pr">&#x20B9;${(it.qty*it.p).toLocaleString('en-IN')}</div>
              <div class="ci-row">
                <button class="cqbtn" onclick="chQty(${it.id},-1)">&#8722;</button>
                <span class="cqnum">${it.qty}</span>
                <button class="cqbtn" onclick="chQty(${it.id},1)">+</button>
                <button class="ci-del" onclick="chQty(${it.id},-9999)">🗑️</button>
              </div>
            </div>
          </div>`).join('');
  }
  renderMenu();
}

/* ── 6. CART OPEN/CLOSE/STEPS ───────────────────────────────── */
function openCart()  { const o=document.getElementById('cartOverlay'); if(o){o.classList.add('on');document.body.style.overflow='hidden';goStep(1);} }
function closeCart() { const o=document.getElementById('cartOverlay'); if(o){o.classList.remove('on');document.body.style.overflow='';} }
function bgClose(e)  { if(e.target===document.getElementById('cartOverlay')) closeCart(); }
function goStep(n) {
  const s1=document.getElementById('stp1'), s2=document.getElementById('stp2');
  if(s1) s1.style.display=n===1?'flex':'none';
  if(s2) s2.style.display=n===2?'flex':'none';
}
function pickPay(el) { document.querySelectorAll('.popt').forEach(p=>p.classList.remove('sel')); el.classList.add('sel'); selPay=el.dataset.p; }

/* ── 7. ORDER ────────────────────────────────────────────────── */
function placeOrder() {
  const nm=document.getElementById('uName').value.trim();
  const ph=document.getElementById('uPhone').value.trim();
  const em=document.getElementById('uEmail').value.trim();
  const ad=document.getElementById('uAddr').value.trim();
  if(!nm||!ph||!em||!ad){ showToast('Please fill all required fields!','⚠️'); return; }
  orderInfo={name:nm,phone:ph,email:em,addr:ad,total:getTotal(),pay:selPay,snap:{...cart},ref:'RC'+Date.now()};
  closeCart();
  openPayment();
}

/* ── 8. PAYMENT ──────────────────────────────────────────────── */
function openPayment() {
  const T=orderInfo.total;
  const pa=document.getElementById('popAmt'); if(pa) pa.textContent='₹'+T.toLocaleString('en-IN');
  const qa=document.getElementById('qrAmtHint'); if(qa) qa.textContent=T;
  const pn=document.getElementById('popName'); if(pn) pn.innerHTML=`Hi <strong>${orderInfo.name}</strong> 👋 — order confirmed! Ref: <strong>${orderInfo.ref}</strong>`;
  const rows=Object.values(orderInfo.snap).map(it=>`<div class="pb-row"><span class="pr-n">${it.fullName} &times;${it.qty}</span><span class="pr-v">&#x20B9;${(it.qty*it.p).toLocaleString('en-IN')}</span></div>`).join('');
  const ps=document.getElementById('pbSum');
  if(ps) ps.innerHTML=`<h4>Order Summary</h4>${rows}<hr class="pb-hr"><div class="pb-row tot"><span class="pr-n">Total</span><span class="pr-v">&#x20B9;${T.toLocaleString('en-IN')}</span></div>`;
  drawQR(T);
  const po=document.getElementById('payOverlay'); if(po) po.classList.add('on');
}
function drawQR(amt) {
  const canvas=document.getElementById('qrCanvas'); if(!canvas) return;
  const ctx=canvas.getContext('2d'); ctx.clearRect(0,0,180,180);
  const upi=`upi://pay?pa=royalcrave@upi&pn=Royal+Crave&am=${amt}&cu=INR&tn=Order+${orderInfo.ref}`;
  try {
    if(typeof QRCode!=='undefined'){
      const tmp=document.createElement('div');
      new QRCode(tmp,{text:upi,width:156,height:156,colorDark:'#1A0E00',colorLight:'#FFFFFF',correctLevel:QRCode.CorrectLevel.H});
      setTimeout(()=>{
        const el=tmp.querySelector('img')||tmp.querySelector('canvas');
        if(el){const img=new Image();img.onload=()=>ctx.drawImage(img,12,12,156,156);img.src=el.tagName==='CANVAS'?el.toDataURL():el.src;}
      },150);
    } else fallbackQR(canvas);
  } catch(_){ fallbackQR(canvas); }
}
function fallbackQR(canvas) {
  const ctx=canvas.getContext('2d'),S=6,G=28;
  ctx.fillStyle='#fff'; ctx.fillRect(0,0,180,180); ctx.fillStyle='#1A0E00';
  for(let r=0;r<G;r++) for(let c=0;c<G;c++) {
    const inF=(r<7&&(c<7||c>=G-7))||(r>=G-7&&c<7);
    if(inF||Math.random()>.5) ctx.fillRect(4+c*S,4+r*S,S-1,S-1);
  }
  [[0,0],[0,21],[21,0]].forEach(([r,c])=>{
    ctx.clearRect(4+c*S,4+r*S,S*7,S*7);
    ctx.fillStyle='#1A0E00'; ctx.fillRect(4+c*S,4+r*S,S*7,S*7);
    ctx.fillStyle='#fff';    ctx.fillRect(4+c*S+S,4+r*S+S,S*5,S*5);
    ctx.fillStyle='#1A0E00'; ctx.fillRect(4+c*S+S*2,4+r*S+S*2,S*3,S*3);
    ctx.fillStyle='#fff';    ctx.fillRect(4+c*S+S*2.5,4+r*S+S*2.5,S*2,S*2);
    ctx.fillStyle='#1A0E00'; ctx.fillRect(4+c*S+S*2.8,4+r*S+S*2.8,S*1.4,S*1.4);
  });
}
function closePayment() { const po=document.getElementById('payOverlay'); if(po) po.classList.remove('on'); cart={}; syncAll(); }
function buildMsg() {
  const lines=Object.values(orderInfo.snap).map(it=>`  • ${it.fullName} ×${it.qty} = ₹${it.qty*it.p}`).join('\n');
  return `🍽️ *Royal Crave Restaurant*\n*Order Confirmed!* (Ref: ${orderInfo.ref})\n\n👤 Customer : ${orderInfo.name}\n📞 Phone    : ${orderInfo.phone}\n📍 Address  : ${orderInfo.addr}\n\n🧾 Order:\n${lines}\n\n💰 *Total   : ₹${orderInfo.total}*\n💳 Payment  : ${orderInfo.pay.toUpperCase()}\n\n📱 UPI ID  : royalcrave@upi\n🔗 Pay now : https://pay.royalcrave.in/${orderInfo.ref}\n\nThank you for ordering from Royal Crave! 🙏`;
}
function doWhatsApp() { const ph=orderInfo.phone.replace(/\D/g,''); window.open(`https://wa.me/${ph.length>=12?ph:'91'+ph}?text=${encodeURIComponent(buildMsg())}`,'_blank'); showToast('Opening WhatsApp…','💬'); }
function doEmail()    { window.open(`mailto:${orderInfo.email}?subject=${encodeURIComponent('Royal Crave – Order Confirmation 🍽️')}&body=${encodeURIComponent(buildMsg().replace(/\*/g,''))}`,'_blank'); showToast('Opening email…','📧'); }

/* ── 9. NEWSLETTER ───────────────────────────────────────────── */
function subscribeNewsletter(e) {
  e.preventDefault();
  const inp=document.getElementById('nlEmail');
  if(!inp) return;
  const val=inp.value.trim();
  if(!val||!val.includes('@')){ showToast('Please enter a valid email!','⚠️'); return; }
  showToast('Subscribed! 25% off on your first order 🎉','🎁');
  inp.value='';
}

/* ── 10. TOAST ───────────────────────────────────────────────── */
let toastTimer=null;
function showToast(msg,icon='🎉') {
  const el=document.getElementById('topToast'); if(!el) return;
  el.querySelector('.t-icon').textContent=icon;
  el.querySelector('.t-text').textContent=msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove('show'),3200);
}

/* ── 11. INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded',()=>{ initHero(); renderMenu(); });