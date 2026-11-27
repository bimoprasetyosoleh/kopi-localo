/* Kopi Localo — frontend demo
   Ganti nomor WhatsApp di bawah dengan nomor bisnis format internasional,
   tanpa tanda +, spasi, atau angka 0 di depan. Contoh: 6281234567890.
*/
const CONFIG = {
  whatsappNumber: "6281234567890",
  currency: "id-ID",
  storageKey: "kopiLocaloCart"
};

const products = [
  {id:1,name:"Localo Signature",category:"coffee",label:"BEST SELLER",price:28000,description:"Espresso, fresh milk, and our house-made palm sugar.",image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85"},
  {id:2,name:"Iced Americano",category:"coffee",label:"CLASSIC",price:22000,description:"Bold espresso with a clean, refreshing finish.",image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=85"},
  {id:3,name:"Cafe Latte",category:"coffee",label:"FAVORITE",price:27000,description:"Smooth espresso balanced with silky steamed milk.",image:"https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=85"},
  {id:4,name:"Caramel Macchiato",category:"coffee",label:"SWEET NOTE",price:32000,description:"Espresso, creamy milk, and a touch of caramel.",image:"https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=85"},
  {id:5,name:"Matcha Cloud",category:"non-coffee",label:"NEW",price:30000,description:"Earthy Japanese matcha with a soft creamy layer.",image:"https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=85"},
  {id:6,name:"Chocolate Cream",category:"non-coffee",label:"COMFORT",price:29000,description:"Rich chocolate, fresh milk, and a velvety finish.",image:"https://i.pinimg.com/236x/28/03/a3/2803a381f4a224e0fee5acfdb4be9d4c.jpg"},
  {id:7,name:"Butter Croissant",category:"bites",label:"FRESH DAILY",price:19000,description:"Golden, flaky layers with a buttery aroma.",image:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85"},
  {id:8,name:"Cinnamon Roll",category:"bites",label:"SWEET BITE",price:24000,description:"Soft baked roll with cinnamon and light glaze.",image:"https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=85"}
];

const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];
const formatPrice = value => new Intl.NumberFormat(CONFIG.currency,{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
let activeCategory = "all";
let searchTerm = "";
let cart = loadCart();
let toastTimer;

function loadCart(){
  try {
    const stored = JSON.parse(localStorage.getItem(CONFIG.storageKey) || "[]");
    return Array.isArray(stored) ? stored.filter(item => products.some(p => p.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch { return []; }
}
function saveCart(){ localStorage.setItem(CONFIG.storageKey,JSON.stringify(cart)); }
function getProduct(id){ return products.find(product => product.id === Number(id)); }
function cartQuantity(){ return cart.reduce((sum,item)=>sum+item.quantity,0); }
function cartTotal(){ return cart.reduce((sum,item)=>sum+(getProduct(item.id)?.price || 0)*item.quantity,0); }

function renderProducts(){
  const filtered = products.filter(product => {
    const categoryMatch = activeCategory === "all" || product.category === activeCategory;
    const query = searchTerm.toLowerCase();
    const searchMatch = product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  });
  $("#productGrid").innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.label}</span>
        <button class="quick-add" data-add="${product.id}" aria-label="Tambah ${product.name} ke keranjang">+</button>
      </div>
      <div class="product-meta"><h3 class="product-name">${product.name}</h3><span class="product-price">${formatPrice(product.price)}</span></div>
      <p class="product-description">${product.description}</p>
    </article>`).join("");
  $("#emptyState").classList.toggle("hidden",filtered.length !== 0);
}

function addToCart(id){
  const product = getProduct(id);
  if(!product) return;
  const existing = cart.find(item => item.id === product.id);
  if(existing) existing.quantity += 1;
  else cart.push({id:product.id,quantity:1});
  saveCart(); renderCart(); showToast(`${product.name} ditambahkan ke keranjang.`);
}
function updateQuantity(id,change){
  const item = cart.find(entry => entry.id === Number(id));
  if(!item) return;
  item.quantity += change;
  if(item.quantity <= 0) cart = cart.filter(entry => entry.id !== Number(id));
  saveCart(); renderCart();
}
function removeFromCart(id){
  cart = cart.filter(item => item.id !== Number(id));
  saveCart(); renderCart(); showToast("Produk dihapus dari keranjang.");
}
function renderCart(){
  $("#cartCount").textContent = cartQuantity();
  $("#cartSubtotal").textContent = formatPrice(cartTotal());
  $("#checkoutTotal").textContent = formatPrice(cartTotal());
  const hasItems = cart.length > 0;
  $("#cartEmpty").classList.toggle("hidden",hasItems);
  $("#cartSummary").classList.toggle("hidden",!hasItems);
  $("#cartItems").innerHTML = cart.map(item => {
    const product = getProduct(item.id);
    if(!product) return "";
    return `<div class="cart-item">
      <img src="${product.image}" alt="${product.name}">
      <div><h3>${product.name}</h3><p>${formatPrice(product.price)}</p>
        <div class="quantity-control">
          <button data-quantity="${product.id}" data-change="-1" aria-label="Kurangi ${product.name}">−</button>
          <span>${item.quantity}</span>
          <button data-quantity="${product.id}" data-change="1" aria-label="Tambah ${product.name}">+</button>
          <button class="remove-item" data-remove="${product.id}">Remove</button>
        </div>
      </div>
      <strong class="cart-item-price">${formatPrice(product.price*item.quantity)}</strong>
    </div>`;
  }).join("");
}

function openCart(){
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden","false");
  $("#drawerBackdrop").classList.add("show");
  document.body.classList.add("no-scroll");
  $("#closeCartButton").focus();
}
function closeCart(){
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden","true");
  $("#drawerBackdrop").classList.remove("show");
  if(!$("#checkoutBackdrop").classList.contains("show")) document.body.classList.remove("no-scroll");
}
function openCheckout(){
  if(!cart.length){showToast("Keranjangmu masih kosong.");return;}
  closeCart();
  $("#checkoutBackdrop").classList.add("show");
  document.body.classList.add("no-scroll");
  $("#customerName").focus();
}
function closeCheckout(){
  $("#checkoutBackdrop").classList.remove("show");
  document.body.classList.remove("no-scroll");
}

function submitOrder(event){
  event.preventDefault();
  if(!cart.length){showToast("Keranjangmu masih kosong.");closeCheckout();return;}
  const name = $("#customerName").value.trim();
  const phone = $("#customerPhone").value.trim();
  const type = $("#orderType").value;
  const note = $("#orderNote").value.trim();
  if(name.length < 2){showToast("Masukkan nama yang valid.");return;}
  if(!/^[0-9+\-\s()]{8,20}$/.test(phone)){showToast("Periksa kembali nomor WhatsApp kamu.");return;}
  if(!/^\d{10,15}$/.test(CONFIG.whatsappNumber)){
    showToast("Nomor WhatsApp toko belum dikonfigurasi. Silakan hubungi pengelola demo.");
    return;
  }
  const lines = cart.map(item => {
    const product = getProduct(item.id);
    return `• ${product.name} x${item.quantity} — ${formatPrice(product.price*item.quantity)}`;
  });
  const message = [
    "Halo Kopi Localo! Saya ingin melakukan pemesanan.",
    "",
    `Nama: ${name}`,
    `No. WhatsApp: ${phone}`,
    `Tipe pesanan: ${type}`,
    "",
    "Pesanan:",
    ...lines,
    "",
    `TOTAL: ${formatPrice(cartTotal())}`,
    note ? `Catatan: ${note}` : "",
    "",
    "Mohon konfirmasi ketersediaan dan detail pembayarannya. Terima kasih!"
  ].filter(Boolean).join("\n");
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url,"_blank","noopener,noreferrer");
  cart = [];
  saveCart(); renderCart(); closeCheckout();
  $("#checkoutForm").reset();
  showToast("Detail pesanan disiapkan. Selesaikan pengiriman di WhatsApp.");
}

function showToast(message){
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2800);
}

$("#productGrid").addEventListener("click",event=>{
  const button = event.target.closest("[data-add]");
  if(button) addToCart(button.dataset.add);
});
$("#cartItems").addEventListener("click",event=>{
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if(quantityButton) updateQuantity(quantityButton.dataset.quantity,Number(quantityButton.dataset.change));
  if(removeButton) removeFromCart(removeButton.dataset.remove);
});
$("#categoryTabs").addEventListener("click",event=>{
  const button = event.target.closest("[data-category]");
  if(!button) return;
  activeCategory = button.dataset.category;
  $$(".category-tab").forEach(tab=>tab.classList.toggle("active",tab===button));
  renderProducts();
});
$("#menuSearch").addEventListener("input",event=>{
  searchTerm = event.target.value.trim();
  renderProducts();
});
$("#showAllButton").addEventListener("click",()=>{
  activeCategory = "all"; searchTerm = "";
  $("#menuSearch").value = "";
  $$(".category-tab").forEach(tab=>tab.classList.toggle("active",tab.dataset.category==="all"));
  renderProducts();
});
$("#openCartButton").addEventListener("click",openCart);
$("#closeCartButton").addEventListener("click",closeCart);
$("#drawerBackdrop").addEventListener("click",closeCart);
$("#continueShopping").addEventListener("click",()=>{closeCart();$("#menu").scrollIntoView({behavior:"smooth"});});
$("#checkoutButton").addEventListener("click",openCheckout);
$("#closeCheckoutButton").addEventListener("click",closeCheckout);
$("#checkoutBackdrop").addEventListener("click",event=>{if(event.target===$("#checkoutBackdrop"))closeCheckout();});
$("#checkoutForm").addEventListener("submit",submitOrder);
$("#mobileMenuToggle").addEventListener("click",()=>{
  const nav = $("#mainNav");
  const isOpen = nav.classList.toggle("open");
  $("#mobileMenuToggle").setAttribute("aria-expanded",String(isOpen));
});
$$(".main-nav a").forEach(link=>link.addEventListener("click",()=>{
  $("#mainNav").classList.remove("open");
  $("#mobileMenuToggle").setAttribute("aria-expanded","false");
}));
$("#newsletterForm").addEventListener("submit",event=>{
  event.preventDefault();
  const email = $("#newsletterEmail").value.trim();
  if(!email) return;
  $("#newsletterMessage").textContent = "Terima kasih! Form ini merupakan simulasi demo dan belum menyimpan email.";
  $("#newsletterEmail").value = "";
  showToast("Terima kasih sudah tertarik dengan Localo!");
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){closeCart();closeCheckout();}
});
$("#currentYear").textContent = new Date().getFullYear();

renderProducts();
renderCart();
