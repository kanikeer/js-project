const sampleProducts = [
  {id:1,title:'Margherita Pizza',desc:'Classic cheese & basil',price:249,cuisine:'Pizza',veg:true,image:"pizza.jpg"},
  {id:2,title:'Pepperoni Pizza',desc:'Pepperoni & cheese',price:299,cuisine:'Pizza',veg:false,image:'pizza1.jpg'},
  {id:3,title:'Paneer Butter Masala',desc:'Rich tomato gravy with paneer',price:219,cuisine:'Indian',veg:true,image:'p.jpg'},
  {id:4,title:'Chicken Biryani',desc:'Aromatic basmati with chicken',price:299,cuisine:'Biryani',veg:false,image:'c.jpg'},
  {id:5,title:'Veg Biryani',desc:'Aromatic basmati with vegetables',price:179,cuisine:'Biryani',veg:true,image:'v.jpg'},
  {id:6,title:'Prawn Biryani',desc:'Spiced prawns with rice',price:349,cuisine:'Biryani',veg:false,image:'prawn.jpg'},
  {id:7,title:'Tandoori Chicken',desc:'Smoky grilled chicken',price:269,cuisine:'Indian',veg:false,image:'t.jpg'},
  {id:8,title:'Butter Naan',desc:'Soft buttered flatbread',price:49,cuisine:'Indian',veg:true,image:'b.jpg'},
  {id:9,title:'Masala Dosa',desc:'Crispy dosa with potato masala',price:129,cuisine:'South Indian',veg:true,image:'masala.jpg'},
  {id:10,title:'Idli Sambar',desc:'Steamed rice cakes with sambar',price:99,cuisine:'South Indian',veg:true,image:'idly.jpg'},
  {id:11,title:'Chicken Kebab',desc:'Spiced grilled skewers',price:199,cuisine:'Grill',veg:false,image:'chicken.jpg'},
  {id:12,title:'Fish Fry',desc:'Crispy spiced fish',price:219,cuisine:'Seafood',veg:false,image:'fish.jpg'},
  {id:13,title:'Grilled Salmon',desc:'Herb butter salmon fillet',price:399,cuisine:'Seafood',veg:false,image:'grilled.jpg'},
  {id:14,title:'Veg Wrap',desc:'Falafel, greens & hummus',price:149,cuisine:'Wraps',veg:true,image:'veg.jpg'},
  {id:15,title:'Chicken Shawarma',desc:'Middle-Eastern wrap',price:159,cuisine:'Wraps',veg:false,image:'chicken shawarma.jpg'},
  {id:16,title:'Caesar Salad',desc:'Romaine, parmesan, croutons',price:179,cuisine:'Salad',veg:true,image:'salad.jpg'},
  {id:17,title:'Greek Salad',desc:'Feta, olives, cucumber',price:189,cuisine:'Salad',veg:true,image:'greek salad.jpg'},
  {id:18,title:'Pasta Alfredo',desc:'Creamy white sauce pasta',price:229,cuisine:'Pasta',veg:true,image:'pasta.jpg'},
  {id:19,title:'Pasta Arrabbiata',desc:'Spicy tomato pasta',price:219,cuisine:'Pasta',veg:true,image:'pasta Arrabbiata.jpg'},
  {id:20,title:'Lasagna',desc:'Baked pasta layers',price:279,cuisine:'Pasta',veg:false,image:'l.jpg'},
  {id:21,title:'Chicken Burger',desc:'Grilled chicken patty',price:199,cuisine:'Burgers',veg:false,image:'burger.jpg'},
  {id:22,title:'Veg Burger',desc:'Crispy veg patty',price:169,cuisine:'Burgers',veg:true,image:'veg burger.jpg'},
  {id:23,title:'Club Sandwich',desc:'Triple layer sandwich',price:149,cuisine:'Sandwich',veg:true,image:'club.jpg'},
  {id:24,title:'Grilled Cheese Sandwich',desc:'Melted cheese sandwich',price:129,cuisine:'Sandwich',veg:true,image:'g.jpg'},
  {id:25,title:'Schezwan Noodles',desc:'Spicy chinese noodles',price:159,cuisine:'Chinese',veg:false,image:'noodles.jpg'},
  {id:26,title:'Veg Hakka Noodles',desc:'Stir fried noodles',price:139,cuisine:'Chinese',veg:true,image:'veg noodles.jpg'},
  {id:27,title:'Chilli Chicken',desc:'Hot & spicy chicken',price:189,cuisine:'Chinese',veg:false,image:'chilli.jpg'},
  {id:28,title:'Spring Rolls',desc:'Veg crispy rolls',price:129,cuisine:'Chinese',veg:true,image:'s.jpg'},
  {id:29,title:'Sushi Platter',desc:'Assorted sushi pieces',price:499,cuisine:'Japanese',veg:false,image:'sushi.jpg'},
  {id:30,title:'Ramen Bowl',desc:'Noodles in rich broth',price:299,cuisine:'Japanese',veg:false,image:'ramen.jpg'},
  {id:31,title:'Chocolate Brownie',desc:'Warm brownie with ice-cream',price:119,cuisine:'Dessert',veg:true,image:'chocolate brownie.jpg'},
  {id:32,title:'Cheesecake',desc:'Creamy baked cheesecake',price:149,cuisine:'Dessert',veg:true,image:'cheesecake.jpg'},
  {id:33,title:'Gulab Jamun',desc:'Indian syrupy dessert',price:89,cuisine:'Dessert',veg:true,image:'gulab jamun.jpg'},
  {id:34,title:'Rasmalai',desc:'Milk-soaked sweet',price:99,cuisine:'Dessert',veg:true,image:'rasmalai.jpg'},
  {id:35,title:'Chocolate Lava Cake',desc:'Molten chocolate center',price:159,cuisine:'Dessert',veg:true,image:'lava.jpg'},
  {id:36,title:'Falooda',desc:'Rose vermicelli dessert drink',price:129,cuisine:'Dessert',veg:true,image:'falooda.jpg'},
  {id:37,title:'Masala Fries',desc:'Spiced crispy fries',price:99,cuisine:'Snacks',veg:true,image:'masala fries.jpg'},
  {id:38,title:'Paneer Tikka',desc:'Grilled spiced paneer',price:199,cuisine:'Starters',veg:true,image:'paneer.jpg'},
  {id:39,title:'Chicken 65',desc:'Spicy fried chicken',price:189,cuisine:'Starters',veg:false,image:'chicken 65.jpg'},
  {id:40,title:'Momos (Veg)',desc:'Steamed vegetable momos',price:129,cuisine:'Snacks',veg:true,image:'momos.jpg'},
  {id:41,title:'Momos (Chicken)',desc:'Steamed chicken momos',price:139,cuisine:'Snacks',veg:false,image:'chicken momos.jpg'},
  {id:42,title:'Onion Pakoda',desc:'Crispy onion fritters',price:89,cuisine:'Snacks',veg:true,image:'onion.jpg'},
  {id:43,title:'Veg Fried Rice',desc:'Wok fried rice with veggies',price:149,cuisine:'Rice',veg:true,image:'friedrice.jpg'},
  {id:44,title:'Egg Fried Rice',desc:'Fried rice with egg',price:159,cuisine:'Rice',veg:false,image:'egg.jpg'},
  {id:45,title:'Mutton Curry',desc:'Slow-cooked mutton curry',price:349,cuisine:'Indian',veg:false,image:'mutton.jpg'},
  {id:46,title:'Naan with Garlic',desc:'Garlic flavored naan',price:69,cuisine:'Indian',veg:true,image:'naan.jpg'},
  {id:47,title:'Avocado Toast',desc:'Smashed avocado on toast',price:189,cuisine:'Breakfast',veg:true,image:'avacoda.jpg'},
  {id:48,title:'Pancakes with Syrup',desc:'Stack of fluffy pancakes',price:159,cuisine:'Breakfast',veg:true,image:'pan.jpg'},
  {id:49,title:'Omelette',desc:'Three egg omelette',price:129,cuisine:'Breakfast',veg:false,image:'omlette.jpg'},
  {id:50,title:'Cold Coffee',desc:'Iced cold coffee',price:99,cuisine:'Beverages',veg:true,image:'cold.jpg'},
  {id:51,title:'Lassi',desc:'Sweet yogurt drink',price:79,cuisine:'Beverages',veg:true,image:'lassi.jpg'},
  {id:52,title:'Masala Chai',desc:'Spiced Indian tea',price:39,cuisine:'Beverages',veg:true,image:'masala chai.jpg'},
  {id:53,title:'Mojito',desc:'Refreshing mint cocktail (mocktail)',price:149,cuisine:'Beverages',veg:true,image:'mojito.jpg'},
  {id:54,title:'Thai Green Curry',desc:'Coconut green curry',price:279,cuisine:'Thai',veg:false,image:'thai.jpg'},
  {id:55,title:'Veg Spring Bowl',desc:'Healthy grain & veg bowl',price:219,cuisine:'Healthy',veg:true,image:'veg bowl.jpg'},
  {id:55,title:'Veg Spring Bowl',desc:'Healthy grain & veg bowl',price:219,cuisine:'Healthy',veg:true,image:'veg bowl.jpg'},
  {id:56,title:'Chocolate Milkshake',desc:'Creamy chocolate shake',price:119,cuisine:'Beverages',veg:true,image:'cm.jpg'},
  {id:57,title:'BBQ Ribs',desc:'Sticky glazed pork ribs',price:429,cuisine:'Grill',veg:false,image:'BBQ.jpg'},
  {id:58,title:'Samosa (2 pcs)',desc:'Potato stuffed pastry',price:69,cuisine:'Snacks',veg:true,image:'samaso.jpg'},
  {id:59,title:'Avial',desc:'Kerala mixed vegetable curry',price:179,cuisine:'Indian',veg:true,image:'avial.jpg'},
  {id:60,title:'Tiramisu',desc:'Coffee-flavoured Italian dessert',price:169,cuisine:'Dessert',veg:true,image:'tiramisu.jpg'}
];
let products = [...sampleProducts];
let cart = {};

const productsEl = document.getElementById('products');
const categoryListEl = document.getElementById('categoryList');
const showCountEl = document.getElementById('showCount');
const cartCountEl = document.getElementById('cartCount');
const cartItemsEl = document.getElementById('cartItems');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartDrawer = document.getElementById('cartDrawer');

function formatINR(n){ return '₹' + n.toFixed(0); }

function renderCategories(){
  const cats = [...new Set(products.map(p => p.cuisine))].sort();
  categoryListEl.innerHTML = '';
  const all = document.createElement('div');
  all.className = 'chip active'; all.textContent = 'All';
  all.addEventListener('click', ()=> {
    document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
    all.classList.add('active');
    renderProducts(products);
  });
  categoryListEl.appendChild(all);
  cats.forEach(c => {
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.textContent = c;
    chip.addEventListener('click', ()=> {
      document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));
      chip.classList.add('active');
      renderProducts(products.filter(p=>p.cuisine === c));
    });
    categoryListEl.appendChild(chip);
  });
}

function renderProducts(list){
  productsEl.innerHTML = '';
  showCountEl.textContent = list.length;
  list.forEach(p => {
    const card = document.createElement('div'); card.className = 'card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}" loading="lazy">
      <div class="title-row">
        <div>
          <strong>${p.title}</strong>
          <div class="desc">${p.desc}</div>
        </div>
        <div class="price">${formatINR(p.price)}</div>
      </div>
      <div class="meta">
        <div style="font-size:12px;color:#888">${p.cuisine} • ${p.veg? 'Veg' : 'Non-Veg'}</div>
        <div class="add-row">
          <div class="qty" data-id="${p.id}"><button class="minus">-</button><div class="count">0</div><button class="plus">+</button></div>
          <button class="btn add" data-id="${p.id}">Add</button>
        </div>
      </div>
    `;
    productsEl.appendChild(card);

    const qtyEl = card.querySelector('.qty');
    const countEl = qtyEl.querySelector('.count');
    if(cart[p.id]) countEl.textContent = cart[p.id].qty;

    qtyEl.querySelector('.plus').addEventListener('click', () => { addToCart(p.id,1); countEl.textContent = cart[p.id].qty; });
    qtyEl.querySelector('.minus').addEventListener('click', () => { addToCart(p.id,-1); countEl.textContent = (cart[p.id]?cart[p.id].qty:0); });
    card.querySelector('.add').addEventListener('click', () => { addToCart(p.id,1); countEl.textContent = cart[p.id].qty; });
  });
}

function addToCart(id,delta){
  const prod = products.find(p => p.id === id);
  if(!prod) return;
  if(!cart[id]) cart[id] = {...prod, qty:0};
  cart[id].qty += delta;
  if(cart[id].qty <= 0) delete cart[id];
  updateCartUI();
}

function updateCartUI(){
  const items = Object.values(cart);
  cartCountEl.textContent = items.reduce((s,i)=>s+i.qty,0);
  cartItemsEl.innerHTML = '';
  let subtotal = 0;
  if(items.length === 0){
    cartItemsEl.innerHTML = '<div style="color:#666">Your cart is empty</div>';
  }
  items.forEach(i => {
    subtotal += i.price * i.qty;
    const div = document.createElement('div'); div.className = 'cart-item';
    div.innerHTML = `
      <img src="${i.image}" alt="${i.title}" style="width:70px;height:55px;object-fit:cover;border-radius:6px">
      <div style="flex:1">
        <div style="font-weight:700">${i.title}</div>
        <div style="font-size:13px;color:#666">${i.qty} × ${formatINR(i.price)}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
        <div style="font-weight:700">${formatINR(i.qty * i.price)}</div>
        <div style="display:flex;gap:6px">
          <button class="btn small dec" data-id="${i.id}">-</button>
          <button class="btn small inc" data-id="${i.id}">+</button>
        </div>
      </div>
    `;
    cartItemsEl.appendChild(div);
  });

  document.querySelectorAll('.btn.small').forEach(b=>{
    b.style.padding='6px 8px';
    b.style.background='#eee';
    b.style.color='#333';
    b.style.borderRadius='6px';
    b.style.border='none';
  });

  document.querySelectorAll('.inc').forEach(b=>b.addEventListener('click', ()=>{ addToCart(parseInt(b.dataset.id),1); }));
  document.querySelectorAll('.dec').forEach(b=>b.addEventListener('click', ()=>{ addToCart(parseInt(b.dataset.id),-1); }));

  cartSubtotalEl.textContent = formatINR(subtotal);
  document.getElementById('cartTotalText').textContent = '🛒 ' + (items.length? items.reduce((s,i)=>s+i.qty,0) + ' items' : 'Cart');

  document.querySelectorAll('.qty').forEach(q=>{
    const id = parseInt(q.dataset.id);
    q.querySelector('.count').textContent = cart[id]?cart[id].qty:0;
  });
}

// search & filters
document.getElementById('searchBtn').addEventListener('click', ()=>{
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const vegOnly = document.getElementById('vegOnly').checked;
  let list = products.filter(p => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.cuisine.toLowerCase().includes(q));
  if(vegOnly) list = list.filter(p => p.veg);
  renderProducts(list);
});
document.getElementById('vegOnly').addEventListener('change', ()=>{ document.getElementById('searchBtn').click(); });

// cart drawer handlers
document.getElementById('openCart').addEventListener('click', ()=>{ cartDrawer.classList.add('open'); cartDrawer.setAttribute('aria-hidden','false'); });
document.getElementById('openCartFloating').addEventListener('click', ()=>{ cartDrawer.classList.add('open'); cartDrawer.setAttribute('aria-hidden','false'); });
document.getElementById('closeCart').addEventListener('click', ()=>{ cartDrawer.classList.remove('open'); cartDrawer.setAttribute('aria-hidden','true'); });
document.getElementById('checkoutBtn').addEventListener('click', ()=> {
  if(Object.keys(cart).length === 0){ alert('Cart is empty'); return; }
  alert('Checkout — integrate payment/order API here.');
});

function init(){ renderCategories(); renderProducts(products); updateCartUI(); }
init();
// 🌟 OFFERS link smooth scroll
const offers = document.querySelectorAll('.offer-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 1s ease forwards';
      }
    });
  });

  offers.forEach(offer => observer.observe(offer));
// 🌟 LOGIN modal open/close + basic login
const loginModal = document.getElementById('loginModal');
document.getElementById('loginLink').addEventListener('click', (e)=>{
  e.preventDefault();
  loginModal.classList.add('show');
});
document.getElementById('closeLogin').addEventListener('click', ()=> loginModal.classList.remove('show'));

document.getElementById('loginBtn').addEventListener('click', ()=>{
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value.trim();
  if(user === '' || pass === '') {
    alert('Please enter both username and password!');
    return;
  }
  alert(`Welcome ${user}! You have successfully logged in 🎉`);
  loginModal.classList.remove('show');
  document.getElementById('loginLink').textContent = 'Logout';
  document.getElementById('loginLink').addEventListener('click', ()=> {
    alert('You have logged out!');
    document.getElementById('loginLink').textContent = 'Login';
  }, {once:true});
});

// 🌟 Add fade animation to all cards when rendering
function animateProducts() {
  document.querySelectorAll('.card').forEach((el, i) => {
    el.style.animation = `fadeInUp .5s ease ${(i * 0.05)}s forwards`;
    el.style.opacity = 0;
  });
}

// modify existing renderProducts call to include animation
const _oldRenderProducts = renderProducts;
renderProducts = function(list) {
  _oldRenderProducts(list);
  animateProducts();
}
// 🌈 OFFERS LINK SCROLL + ANIMATION
const offersLink = document.getElementById("offersLink");
const offersSection = document.getElementById("offersSection");

offersLink.addEventListener("click", (e) => {
  e.preventDefault();
  offersSection.scrollIntoView({ behavior: "smooth" });
});

// 🌈 Animate offers when visible
const offerCards = document.querySelectorAll(".offer-card");

function showOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  offerCards.forEach((card) => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < triggerBottom) {
      card.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", showOnScroll);
showOnScroll(); // Run on page load

