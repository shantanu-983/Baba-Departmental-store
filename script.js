const products = [
  {id:1,name:"Premium Toor Dal",category:"Groceries",size:"1 kg • Loose / packaged",price:175,mrp:195,tag:"Daily essential",image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Everyday Basmati Rice",category:"Groceries",size:"1 kg • Packaged",price:92,mrp:105,tag:"Popular",image:"https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Wheat Atta",category:"Groceries",size:"5 kg • Packaged",price:285,mrp:310,tag:"Kitchen staple",image:"https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Poha (Chura)",category:"Groceries",size:"1 kg • Loose / packaged",price:82,mrp:95,tag:"Breakfast pick",image:"https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Classic Potato Chips",category:"Snacks",size:"Pack • Assorted sizes",price:25,mrp:30,tag:"Snack time",image:"https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Namkeen Mixture",category:"Snacks",size:"200 g • Packaged",price:58,mrp:65,tag:"Tea-time favourite",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Assorted Biscuits",category:"Snacks",size:"Family pack",price:42,mrp:50,tag:"Family pick",image:"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Milk",category:"Dairy & Drinks",size:"500 ml • Packaged",price:34,mrp:36,tag:"Daily essential",image:"https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=80"},
  {id:9,name:"Cold Drink",category:"Dairy & Drinks",size:"750 ml • Assorted flavours",price:50,mrp:55,tag:"Chilled refreshment",image:"https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=700&q=80"},
  {id:10,name:"Bathing Soap",category:"Personal Care",size:"1 bar • Assorted brands",price:38,mrp:45,tag:"Personal care",image:"https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=700&q=80"},
  {id:11,name:"Shampoo",category:"Personal Care",size:"180 ml • Assorted brands",price:125,mrp:145,tag:"Personal care",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80"},
  {id:12,name:"Agarbatti",category:"Puja",size:"1 pack • Assorted fragrances",price:35,mrp:40,tag:"Puja essential",image:"https://images.unsplash.com/photo-1606293926075-69a00db905a6?auto=format&fit=crop&w=700&q=80"},
  {id:13,name:"Notebook",category:"Stationery",size:"Single notebook",price:55,mrp:60,tag:"Study essential",image:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=80"},
  {id:14,name:"Household Cleaner",category:"Household",size:"500 ml • Demo item",price:95,mrp:110,tag:"Home care",image:"https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=700&q=80"},
  {id:15,name:"Sewing Thread Set",category:"Sewing",size:"Assorted colours",price:70,mrp:80,tag:"Craft & stitching",image:"https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=700&q=80"},
  {id:16,name:"Chana (Chickpeas)",category:"Groceries",size:"1 kg • Loose / packaged",price:105,mrp:120,tag:"Protein pantry",image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80?auto=format&fit=crop&w=700&q=80"}

  ,{id:17,name:"Potatoes",category:"Groceries",size:"1 kg • Loose",price:30,mrp:35,tag:"Kitchen staple",image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80"}
  ,{id:18,name:"Onions",category:"Groceries",size:"1 kg • Loose",price:35,mrp:40,tag:"Kitchen staple",image:"https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=700&q=80"}
  ,{id:19,name:"White Sugar",category:"Groceries",size:"1 kg • Loose / packaged",price:48,mrp:55,tag:"Daily essential",image:"https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&w=700&q=80"}
  ,{id:20,name:"Jaggery (Gud)",category:"Groceries",size:"500 g • Loose / packaged",price:45,mrp:55,tag:"Pantry essential",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80"}
  ,{id:21,name:"Chole (Chickpeas)",category:"Groceries",size:"1 kg • Loose / packaged",price:95,mrp:110,tag:"Pantry essential",image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80"}
  ,{id:22,name:"Roasted Chana",category:"Snacks",size:"200 g • Loose / packaged",price:45,mrp:50,tag:"Tea-time snack",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80"}
  ,{id:23,name:"Chocolate Bar",category:"Snacks",size:"Single • Assorted brands",price:30,mrp:35,tag:"Sweet treat",image:"https://images.unsplash.com/photo-1548907040-4d42bfc2a5f2?auto=format&fit=crop&w=700&q=80"}
  ,{id:24,name:"Hair Conditioner",category:"Personal Care",size:"Assorted sizes / brands",price:145,mrp:165,tag:"Personal care",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80"}
  ,{id:25,name:"Hair Oil",category:"Personal Care",size:"Assorted sizes / brands",price:95,mrp:110,tag:"Personal care",image:"https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=700&q=80"}
  ,{id:26,name:"Shaving Essentials",category:"Personal Care",size:"Razors / shaving items",price:60,mrp:70,tag:"Grooming",image:"https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=80"}
  ,{id:27,name:"Sindoor & Roli",category:"Puja",size:"Assorted packs",price:25,mrp:30,tag:"Puja essential",image:"https://images.unsplash.com/photo-1606293926075-69a00db905a6?auto=format&fit=crop&w=700&q=80"}
  ,{id:28,name:"Matchbox",category:"Household",size:"Single box / bundle",price:2,mrp:2,tag:"Household essential",image:"https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=700&q=80"}
  ,{id:29,name:"Cashews",category:"Groceries",size:"200 g • Loose / packaged",price:180,mrp:200,tag:"Dry fruits",image:"https://images.unsplash.com/photo-1505576633757-0ac1084af824?auto=format&fit=crop&w=700&q=80"}
  ,{id:30,name:"Raisins (Kishmish)",category:"Groceries",size:"200 g • Loose / packaged",price:75,mrp:90,tag:"Dry fruits",image:"https://images.unsplash.com/photo-1505576633757-0ac1084af824?auto=format&fit=crop&w=700&q=80"}
];

// These are editable DEMO prices for the initial design, not a live store inventory or verified DMart price feed.
let activeCategory = "All";
let searchTerm = "";
let cart = JSON.parse(localStorage.getItem("babaStoreCart") || "[]");

const productGrid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const clearSearch = document.getElementById("clearSearch");
const cartCount = document.getElementById("cartCount");
const overlay = document.getElementById("overlay");
const cartDrawer = document.getElementById("cartDrawer");
const infoModal = document.getElementById("infoModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const toast = document.getElementById("toast");

const money = amount => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(amount);

function getFilteredProducts(){
  let list = products.filter(p => (activeCategory === "All" || p.category === activeCategory) &&
    `${p.name} ${p.category} ${p.size}`.toLowerCase().includes(searchTerm.toLowerCase()));
  const sort = document.getElementById("sortSelect").value;
  if(sort === "low") list.sort((a,b)=>a.price-b.price);
  if(sort === "high") list.sort((a,b)=>b.price-a.price);
  if(sort === "name") list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}
function renderProducts(){
  const list = getFilteredProducts();
  productGrid.innerHTML = list.map(p=>`
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80'">
        <span class="product-tag">${p.tag}</span>
        <button class="wish-button" aria-label="Save ${p.name}" data-wish="${p.id}"><i class="ri-heart-line"></i></button>
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3><button class="quick-view-link" data-detail="${p.id}">View product details <i class="ri-arrow-right-line"></i></button><p class="product-size">${p.size}</p>
        <div class="price-row"><span class="price">${money(p.price)}</span><span class="mrp">${money(p.mrp)}</span></div>
        <p class="price-note">Sample price • confirm in store</p>
        <button class="add-button" data-add="${p.id}"><i class="ri-add-line"></i> Add to Cart</button>
      </div>
    </article>`).join("");
  resultCount.textContent = `Showing ${list.length} ${list.length===1?"product":"products"}${activeCategory!=="All"?" in "+activeCategory:""}`;
  emptyState.classList.toggle("hidden",list.length>0);
  productGrid.classList.toggle("hidden",list.length===0);
  clearSearch.classList.toggle("hidden",!searchTerm && activeCategory==="All");
}
function setCategory(category){
  activeCategory=category;
  document.querySelectorAll(".category-link").forEach(btn=>btn.classList.toggle("active",btn.dataset.category===category));
  renderProducts();
  document.getElementById("products").scrollIntoView({behavior:"smooth",block:"start"});
}
function saveCart(){localStorage.setItem("babaStoreCart",JSON.stringify(cart));renderCart();}
function addToCart(id){
  const found=cart.find(item=>item.id===id);
  if(found) found.qty++; else cart.push({id,qty:1});
  saveCart();
  showToast(`${products.find(p=>p.id===id).name} added to cart`);
}
function changeQty(id,delta){
  const item=cart.find(p=>p.id===id);
  if(!item)return;
  item.qty+=delta;
  if(item.qty<=0)cart=cart.filter(p=>p.id!==id);
  saveCart();
}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.qty,0);
  const subtotal=cart.reduce((sum,item)=>sum+item.qty*(products.find(p=>p.id===item.id)?.price||0),0);
  cartCount.textContent=count;
  document.getElementById("drawerCount").textContent=`(${count})`;
  document.getElementById("cartItems").innerHTML=cart.map(item=>{
    const p=products.find(x=>x.id===item.id);if(!p)return "";
    return `<div class="cart-line"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${money(p.price)} each</small><div class="quantity-control"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><span class="line-price">${money(p.price*item.qty)}</span></div>`;
  }).join("");
  document.getElementById("cartEmpty").classList.toggle("hidden",count>0);
  document.getElementById("cartSummary").classList.toggle("hidden",count===0);
  document.getElementById("cartSubtotal").textContent=money(subtotal);
}
function showOverlay(){overlay.classList.add("visible");}
function hidePanels(){
  overlay.classList.remove("visible");
  cartDrawer.classList.remove("open");cartDrawer.setAttribute("aria-hidden","true");
  infoModal.classList.remove("open");infoModal.setAttribute("aria-hidden","true");
}
function openCart(){hidePanels();showOverlay();cartDrawer.classList.add("open");cartDrawer.setAttribute("aria-hidden","false");}
function openModal(title,body){hidePanels();modalTitle.textContent=title;modalBody.innerHTML=body;showOverlay();infoModal.classList.add("open");infoModal.setAttribute("aria-hidden","false");}
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2300);}
function contactModal(){
  openModal("Let's talk",`<p>Have a question about a product or today's price? Contact Baba Departmental Store.</p>
    <div class="info-row"><i class="ri-user-3-line"></i><div><b>Store owner</b><span>Ajay Kr. Pandey</span></div></div>
    <div class="info-row"><i class="ri-phone-line"></i><div><b>Phone / WhatsApp</b><span>Replace with the owner's verified number</span></div></div>
    <div class="info-row"><i class="ri-map-pin-line"></i><div><b>Store address</b><span>Add the correct shop address before publishing</span></div></div>
    <p class="modal-note">Contact details are placeholders. Add the real phone number, address and opening hours before the site goes live.</p>`);
}
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();searchTerm=document.getElementById("searchInput").value.trim();activeCategory="All";document.querySelectorAll(".category-link").forEach(b=>b.classList.toggle("active",b.dataset.category==="All"));renderProducts();document.getElementById("products").scrollIntoView({behavior:"smooth"});});
document.getElementById("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim();renderProducts();});
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("categoryLinks").addEventListener("click",e=>{const btn=e.target.closest("[data-category]");if(btn)setCategory(btn.dataset.category);});
document.querySelector(".category-grid").addEventListener("click",e=>{const btn=e.target.closest("[data-category]");if(btn)setCategory(btn.dataset.category);});
document.getElementById("allCategories").addEventListener("click",()=>{activeCategory="All";document.querySelectorAll(".category-link").forEach(b=>b.classList.toggle("active",b.dataset.category==="All"));renderProducts();document.getElementById("categories").scrollIntoView({behavior:"smooth"});});
document.getElementById("browseAll").addEventListener("click",()=>setCategory("All"));
document.getElementById("clearSearch").addEventListener("click",()=>{searchTerm="";document.getElementById("searchInput").value="";activeCategory="All";document.querySelectorAll(".category-link").forEach(b=>b.classList.toggle("active",b.dataset.category==="All"));renderProducts();});
document.getElementById("resetProducts").addEventListener("click",()=>{searchTerm="";document.getElementById("searchInput").value="";setCategory("All");});
productGrid.addEventListener("click",e=>{
  const detail=e.target.closest("[data-detail]");
  if(detail){
    const p=products.find(item=>item.id===Number(detail.dataset.detail));
    if(!p)return;
    openModal(p.name,`<div class="product-detail-modal"><img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'"><div><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.size}</p><div class="price-row"><span class="price">${money(p.price)}</span><span class="mrp">${money(p.mrp)}</span></div><p class="modal-note">Preview catalogue only. Brand, pack size, current price and availability should be confirmed with the store.</p><button class="btn btn-primary full-width" data-modal-add="${p.id}"><i class="ri-shopping-cart-2-line"></i> Add to Cart</button></div></div>`);
    return;
  }
  const add=e.target.closest("[data-add]");if(add){addToCart(Number(add.dataset.add));return;}
  const wish=e.target.closest("[data-wish]");if(wish){const icon=wish.querySelector("i");icon.classList.toggle("ri-heart-line");icon.classList.toggle("ri-heart-fill");icon.style.color=icon.classList.contains("ri-heart-fill")?"#d34e55":"";showToast("Saved for this visit");}
});
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartItems").addEventListener("click",e=>{const btn=e.target.closest("[data-qty]");if(btn)changeQty(Number(btn.dataset.qty),Number(btn.dataset.delta));});
document.getElementById("notificationsOpen").addEventListener("click",()=>openModal("Notifications",`<div class="info-row"><i class="ri-information-line"></i><div><b>Welcome to Baba Departmental Store</b><span>This is a website preview. No live offers or order updates have been configured yet.</span></div></div><p class="modal-note">Add real store announcements here when the owner is ready.</p>`));
document.getElementById("contactOpen").addEventListener("click",contactModal);
document.getElementById("heroContact").addEventListener("click",contactModal);
document.getElementById("bannerContact").addEventListener("click",contactModal);
document.getElementById("footerContact").addEventListener("click",contactModal);
document.getElementById("accountOpen").addEventListener("click",()=>openModal("Your account",`<p>This preview does not have secure login or account creation connected to a backend.</p><label for="accountName">Name (demo only)</label><input id="accountName" placeholder="Enter your name"><label for="accountEmail">Email (demo only)</label><input id="accountEmail" type="email" placeholder="you@example.com"><button class="btn btn-primary" id="demoAccount">Continue in preview</button><p class="modal-note">Do not enter passwords or sensitive personal information. This is not a real sign-in form.</p>`));
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length)return;
  const lines=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `${p.name} x ${item.qty} = ${money(p.price*item.qty)}`;}).join("\n");
  const total=cart.reduce((s,item)=>s+products.find(p=>p.id===item.id).price*item.qty,0);
  openModal("Order enquiry",`<p>Your sample cart is ready. This demo cannot send an order until the store owner's verified phone/WhatsApp details are added.</p><div class="modal-note" style="white-space:pre-line">${lines}\n\nSubtotal: ${money(total)}</div><p>Confirm availability and final prices with the store before purchase.</p><button class="btn btn-primary" id="copyOrder">Copy order summary</button>`);
});
document.addEventListener("click",e=>{
  if(e.target.closest("[data-close]"))hidePanels();
  const modalAdd=e.target.closest("[data-modal-add]");
  if(modalAdd){const id=Number(modalAdd.dataset.modalAdd);hidePanels();addToCart(id);openCart();}
  if(e.target.id==="demoAccount"){showToast("Demo only — account is not saved");}
  if(e.target.id==="copyOrder"){
    const text=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `${p.name} x ${item.qty} - ${money(p.price*item.qty)}`;}).join("\n");
    navigator.clipboard?.writeText(text).then(()=>showToast("Order summary copied")).catch(()=>showToast("Please select and copy the order summary"));
  }
});
overlay.addEventListener("click",hidePanels);
document.addEventListener("keydown",e=>{if(e.key==="Escape")hidePanels();});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
