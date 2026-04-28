// Data produk spesifik (Kamu bisa ganti foto & nama di sini satu per satu)
const allProducts = [
    // --- KATEGORI: BUCKET BUNGA MIX ---
    { id: 1, cat: "Bucket Bunga Mix", name: "Bucket Mix 1", price: 300000, img: "mix 1.jpeg" },
    { id: 2, cat: "Bucket Bunga Mix", name: "Bucket Mix 2", price: 280000, img: "mix 2.jpeg" },
    { id: 3, cat: "Bucket Bunga Mix", name: "Bucket Mix 3", price: 290000, img: "mix 3.jpeg" },
    { id: 4, cat: "Bucket Bunga Mix", name: "Bucket Mix 4", price: 300000, img: "mix 4.jpeg" },
    { id: 5, cat: "Bucket Bunga Mix", name: "Bucket Mix 5", price: 267000, img: "mix 5.jpeg" },
    { id: 5, cat: "Bucket Bunga Mix", name: "Bucket Mix 6", price: 200000, img: "mix 6.jpeg" },
    { id: 5, cat: "Bucket Bunga Mix", name: "Bucket Mix 7", price: 250000, img: "mix 7.jpeg" },
    { id: 5, cat: "Bucket Bunga Mix", name: "Bucket Mix 8", price: 285000, img: "mix 8.jpeg" },
    { id: 5, cat: "Bucket Bunga Mix", name: "Bucket Mix 9", price: 255000, img: "mix 9.jpeg" },
    { id: 5, cat: "Bucket Bunga Mix", name: "Bucket Mix 10", price: 260000, img: "mix 10.jpeg" },

    // --- KATEGORI: SATIN ---
    { id: 6, cat: "Bucket Satin", name: "Bucket White Satin", price: 350000, img: "satin 1.jpeg" },
    { id: 7, cat: "Bucket Satin", name: "Bucket Blue Satin", price: 270000, img: "satin 2.jpeg" },
    { id: 8, cat: "Bucket Satin", name: "Bucket Brown Satin", price: 110000, img: "satin 3.jpeg" },
    { id: 9, cat: "Bucket Satin", name: "Bucket Cream Satin", price: 215000, img: "satin 4.jpeg" },
    { id: 10, cat: "Bucket Satin", name: "Bucket Rose Satin", price: 260000, img: "satin 5.jpeg" },
    { id: 10, cat: "Bucket Satin", name: "Bucket Black Satin", price: 290000, img: "satin 6.jpeg" },
    { id: 10, cat: "Bucket Satin", name: "Bucket Maroon Satin", price: 190000, img: "satin 7.jpeg" },
    { id: 10, cat: "Bucket Satin", name: "Bucket Red Satin", price: 288000, img: "satin 8.jpeg" },
    { id: 10, cat: "Bucket Satin", name: "Bucket Pink 1 Satin", price: 210000, img: "satin 9.jpeg" },
    { id: 10, cat: "Bucket Satin", name: "Bucket Pink 2 Satin", price: 290000, img: "satin 10.jpeg" },

    // --- KATEGORI: UANG ---
    { id: 11, cat: "Bucket Uang", name: "Bucket Uang 100k", price: 7000000, img: "uang 1.jpeg" },
    { id: 12, cat: "Bucket Uang", name: "Bucket Uang 20k", price: 400000, img: "uang 2.jpeg" },
    { id: 13, cat: "Bucket Uang", name: "Bucket Uang 10k", price: 300000, img: "uang 3.jpeg" },
    { id: 14, cat: "Bucket Uang", name: "Bucket Uang 50k", price: 850000, img: "uang 4.jpeg" },
    { id: 15, cat: "Bucket Uang", name: "Bucket Uang 5k", price: 200000, img: "uang 5.jpeg" },
    { id: 15, cat: "Bucket Uang", name: "Bucket Uang Flower", price: 4000000, img: "uang 6.jpeg" },
    { id: 15, cat: "Bucket Uang", name: "Bucket Dollar 1", price: 7000000, img: "uang 7.jpeg" },
    { id: 15, cat: "Bucket Uang", name: "Bucket Uang 2k", price: 190000, img: "uang 8.jpeg" },
    { id: 15, cat: "Bucket Uang", name: "Bucket Dollar 2", price: 10000000, img: "uang 9.jpeg" },
    { id: 15, cat: "Bucket Uang", name: "Bucket Uang 75k", price: 900000, img: "uang 10.jpeg" },

    // --- KATEGORI: KAWAT BULU ---
    { id: 16, cat: "Bucket Bunga Kawat Bulu", name: "Candy Cloud Bouquet", price: 210000, img: "kawat bulu 1.jpeg" },
    { id: 17, cat: "Bucket Bunga Kawat Bulu", name: "Cherry Blossom Bouquet", price: 200000, img: "kawat bulu 2.jpeg" },
    { id: 18, cat: "Bucket Bunga Kawat Bulu", name: "Baby Pink Bouquet", price: 210000, img: "kawat bulu 3.jpeg" },
    { id: 19, cat: "Bucket Bunga Kawat Bulu", name: "Fuchsia Poppy Bouquet", price: 300000, img: "kawat bulu 4.jpeg" },
    { id: 20, cat: "Bucket Bunga Kawat Bulu", name: "Fiesta Flowers Bouquet", price: 280000, img: "kawat bulu 5.jpeg" },
    { id: 20, cat: "Bucket Bunga Kawat Bulu", name: "Blomelle Bouquet", price: 290000, img: "Kawat bulu 6.jpeg" },
    { id: 20, cat: "Bucket Bunga Kawat Bulu", name: "Fluffora Bouquet", price: 215000, img: "kawat bulu 7.jpeg" },
    { id: 20, cat: "Bucket Bunga Kawat Bulu", name: "Honey Bouquet", price: 295000, img: "kawat bulu 8.jpeg" },
    { id: 20, cat: "Bucket Bunga Kawat Bulu", name: "Cherie Bloom Bouquet", price: 300000, img: "kawat bulu 9.jpeg" },
    { id: 20, cat: "Bucket Bunga Kawat Bulu", name: "Lunaflora Bouquet", price: 300000, img: "kawat bulu 10.jpeg" },

    // --- KATEGORI: BUAH ---
    { id: 21, cat: "Bucket Buah", name: "Bucket Buah Semangka", price: 190000, img: "bucket buah 1.jpeg" },
    { id: 22, cat: "Bucket Buah", name: "Bucket Buah Strawberry", price: 300000, img: "bucket buah 2.jpeg" },
    { id: 23, cat: "Bucket Buah", name: "Bucket Buah Jeruk", price: 275000, img: "bucket buah 3.jpeg" },
    { id: 24, cat: "Bucket Buah", name: "Bucket Buah Mix 1", price: 280000, img: "bucket buah 4.jpeg" },
    { id: 25, cat: "Bucket Buah", name: "Bucket Buah Anggur", price: 288000, img: "bucket buah 5.jpeg" },
    { id: 25, cat: "Bucket Buah", name: "Bucket Buah Mix 2", price: 290000, img: "buah 6.jpeg" },
    { id: 25, cat: "Bucket Buah", name: "Bucket Buah Mix 3", price: 300000, img: "buah 7.jpeg" },
    { id: 25, cat: "Bucket Buah", name: "Bucket Buah Semangka", price: 235000, img: "buah 8.jpeg" },
    { id: 25, cat: "Bucket Buah", name: "Bucket Buah Mix 4", price: 290000, img: "buah 9.jpeg" },
    { id: 25, cat: "Bucket Buah", name: "Bucket Buah Kelengkeng", price: 287000, img: "buah 10.jpeg" }
];

let cart = [];

// DATA KHUSUS PRODUK DI HOMEPAGE (10 Produk)
const homeSpecificProducts = [
    { name: "Bucket Anyelir", price: 270000, img: "anyelir.jpeg", textColor: "#d62828" },
    { name: "Bucket Aster", price: 300000, img: "aster.jpeg", textColor: "#7209b7" },
    { name: "Bucket Geranium", price: 290000, img: "geranium.jpeg", textColor: "#e85d04" },
    { name: "Bucket Lavender", price: 350000, img: "lavender.jpeg", textColor: "#2c9d6a" },
    { name: "Bucket Lily", price: 275000, img: "lily.jpeg", textColor: "#ff8fa3" },
    { name: "Bucket Matahari", price: 280000, img: "matahari.jpeg", textColor: "#4361ee" },
    { name: "Bucket Alamanda", price: 235000, img: "alamanda.jpeg ", textColor: "#b5179e" },
    { name: "Bucket Violet", price: 190000, img: "violet.jpeg", textColor: "#f72585" },
    { name: "Bucket Tulip", price: 270000, img: "tulip.jpeg", textColor: "#48cae4" },
    { name: "Bucket Mawar", price: 275000, img: "mawar.jpeg", textColor: "#fb8500" }
];

// Ganti fungsi loadProducts yang lama dengan yang ini
function loadProducts() {
    // 1. LOAD PRODUK HOMEPAGE (Tetap sama)
    const homeGrid = document.getElementById('home-product-container');
    homeGrid.innerHTML = '<div class="product-grid" id="grid-home-only"></div>';
    const gridHome = document.getElementById('grid-home-only');

    homeSpecificProducts.forEach(product => {
        gridHome.innerHTML += `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">
                <h3 style="color: ${product.textColor}">${product.name}</h3>
                <p>Rp ${product.price.toLocaleString()}</p>
                <div class="actions">
                    <button class="btn-cart" onclick="addToCart('${product.name}', ${product.price}, '${product.img}')">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                    <button class="btn-buy" onclick="buyNow('${product.name}')">Beli Sekarang</button>
                </div>
            </div>
        `;
    });

    // 2. Inisialisasi Katalog (Tampilkan Semua Produk di awal)
    filterCategory('Semua');
}

// Fungsi BARU untuk Filter Katalog
function filterCategory(category) {
    const catalogGrid = document.getElementById('catalog-grid');
    const buttons = document.querySelectorAll('.cat-btn');
    
    // Update status aktif tombol
    buttons.forEach(btn => {
        if(btn.innerText.includes(category) || (category === 'Semua' && btn.innerText === 'Semua Produk')) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Filter Data
    const filtered = category === 'Semua' 
        ? allProducts 
        : allProducts.filter(p => p.cat === category);

    // Render ke Grid
    catalogGrid.innerHTML = '';
    filtered.forEach(product => {
        const safeId = product.cat.replace(/\s/g, '');
        catalogGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">
                <h3 class="cat-${safeId}">${product.name}</h3>
                <p>Rp ${product.price.toLocaleString()}</p>
                <div class="actions">
                    <button class="btn-cart" onclick="addToCart('${product.name}', ${product.price}, '${product.img}')">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                    <button class="btn-buy" onclick="buyNow('${product.name}')">Beli Sekarang</button>
                </div>
            </div>
        `;
    });
}

// Update juga bagian UpdateCartUI untuk warna total harga
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        if (item.selected) total += item.price;
        cartItems.innerHTML += `
            <div class="cart-item">
                <input type="checkbox" ${item.selected ? 'checked' : ''} onchange="toggleSelect(${index})">
                <img src="${item.img}">
                <div style="flex:1">
                    <h4>${item.name}</h4>
                    <p>Rp ${item.price.toLocaleString()}</p>
                </div>
                <button onclick="removeItem(${index})" style="background:none; border:none; color:red; cursor:pointer">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    // Menggunakan ID container baru untuk warna total yang berbeda
    document.getElementById('total-price').parentElement.id = "total-price-container";
    document.getElementById('total-price').innerText = total.toLocaleString();
}

// Fungsi Navigasi
function showSection(sectionId) {
    if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionId === 'catalog') {
        const catalog = document.getElementById('catalog-section');
        catalog.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'products') {
        const bestSeller = document.getElementById('best-seller-section');
        bestSeller.scrollIntoView({ behavior: 'smooth' });
    }
}

// Fungsi tambahan untuk tombol di Hero
function scrollToBestSeller() {
    document.getElementById('best-seller-section').scrollIntoView({ behavior: 'smooth' });
}

// Keranjang Belanja
function addToCart(name, price, img) {
    cart.push({ name, price, img, selected: true });
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        if (item.selected) total += item.price;
        cartItems.innerHTML += `
            <div class="cart-item">
                <input type="checkbox" ${item.selected ? 'checked' : ''} onchange="toggleSelect(${index})">
                <img src="${item.img}">
                <div style="flex:1">
                    <h4>${item.name}</h4>
                    <p>Rp ${item.price.toLocaleString()}</p>
                </div>
                <button onclick="removeItem(${index})" style="background:none; border:none; color:red; cursor:pointer">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    document.getElementById('total-price').innerText = total.toLocaleString();
}

function toggleSelect(index) {
    cart[index].selected = !cart[index].selected;
    updateCartUI();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = (modal.style.display === 'block') ? 'none' : 'block';
}

// WhatsApp Integration
function buyNow(name) {
    const msg = encodeURIComponent(`Halo Fresh Flowers, saya ingin membeli "${name}" sekarang.`);
    window.open(`https://wa.me/6289680792042?text=${msg}`, '_blank');
}

function checkoutWhatsApp() {
    const selectedItems = cart.filter(item => item.selected);
    if (selectedItems.length === 0) return alert("Pilih produk di keranjang terlebih dahulu!");
    
    let message = "Halo Fresh Flowers, saya ingin pesan:\n\n";
    selectedItems.forEach((item, i) => {
        message += `${i+1}. ${item.name} - Rp ${item.price.toLocaleString()}\n`;
    });
    message += `\n*Total Harga: Rp ${document.getElementById('total-price').innerText}*`;
    
    window.open(`https://wa.me/6289680792042?text=${encodeURIComponent(message)}`, '_blank');
}

window.onload = loadProducts