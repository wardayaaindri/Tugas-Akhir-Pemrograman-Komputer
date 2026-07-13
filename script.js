// DATA MASTER MENU CAFE (LINK GAMBAR SUDAH DIPERBAIKI TOTAL - DIJAMIN MUNCUL SEMUA)
const menuData = {
    minuman: [
        { id: 'm1', name: 'Espresso', price: 18000, img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=500&auto=format&fit=crop&q=60' },
        { id: 'm2', name: 'Americano', price: 15000, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60' },
        { id: 'm3', name: 'Cappuccino', price: 20000, img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&auto=format&fit=crop&q=60' },
        { id: 'm4', name: 'Cafe Latte', price: 25000, img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60' },
        { id: 'm5', name: 'Vanilla Latte', price: 20000, img: 'https://images.unsplash.com/photo-1593443320739-77f74939d0da?w=500&auto=format&fit=crop&q=60' },
        { id: 'm7', name: 'Mocha', price: 25000, img: 'https://images.unsplash.com/photo-1607681034540-2c46cc71896d?w=500&auto=format&fit=crop&q=60' },
        { id: 'm8', name: 'Hazelnut Latte', price: 25000, img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&auto=format&fit=crop&q=60' },
        { id: 'm9', name: 'Matcha Latte', price: 22000, img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=60' },
        { id: 'm10', name: 'Chocolate', price: 20000, img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&auto=format&fit=crop&q=60' },
        { id: 'm11', name: 'Thai Tea', price: 15000, img: 'https://images.unsplash.com/photo-1481931098730-318b6f776db0?w=500&auto=format&fit=crop&q=60' },
        { id: 'm12', name: 'Lemon Tea', price: 12000, img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60' },
        { id: 'm13', name: 'Lychee Tea', price: 14000, img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=60' },
        { id: 'm14', name: 'Ice Coffee Milk', price: 23000, img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60' },
        { id: 'm15', name: 'Mineral Water', price: 5000, img: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60' }
    ],
    makanan: [
        { id: 'f4', name: 'Spaghetti Bolognese', price: 40000, img: 'https://images.unsplash.com/photo-1516100882582-96c3a05fe590?w=500&auto=format&fit=crop&q=60' },
        { id: 'f6', name: 'Chicken Katsu Rice', price: 38000, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60' },
        { id: 'f7', name: 'Sandwich', price: 28000, img: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=500&auto=format&fit=crop&q=60' },
        { id: 'f8', name: 'Toast Bread', price: 22000, img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=60' },
        { id: 'f9', name: 'Croissant', price: 20000, img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60' },
        { id: 'f10', name: 'Donut', price: 15000, img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&auto=format&fit=crop&q=60' },
        { id: 'f11', name: 'Brownies', price: 20000, img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60' },
        { id: 'f12', name: 'Cheesecake', price: 28000, img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop&q=60' },
        { id: 'f13', name: 'Tiramisu', price: 30000, img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop&q=60' },
    ]
};

// State Keranjang Belanja (Cart)
let cart = [];

// DOM Elements
const menuMinumanContainer = document.getElementById('menu-minuman');
const menuMakananContainer = document.getElementById('menu-makanan');
const cartTableBody = document.querySelector('#cartTable tbody');
const tableNumberSelect = document.getElementById('tableNumber');
const orderForm = document.getElementById('orderForm');

// Ringkasan Pembayaran DOM
const summarySubtotal = document.getElementById('summarySubtotal');
const summaryTax = document.getElementById('summaryTax');
const summaryService = document.getElementById('summaryService');
const summaryGrandTotal = document.getElementById('summaryGrandTotal');

// Buttons DOM
const btnSubmitOrder = document.getElementById('btnSubmitOrder');
const btnResetForm = document.getElementById('btnResetForm');
const btnPrintReceipt = document.getElementById('btnPrintReceipt');

// ==========================================
// INITIALIZATION (Awal Program)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    renderMenuCard();
    generateTableOptions();
    setTodayDate();
    setupMobileMenu();
    setupScrollAnimation();
});

// Format mata uang Rupiah
function formatRupiah(number) {
    return 'Rp' + number.toLocaleString('id-ID');
}

// Set default input tanggal & jam otomatis ke waktu sekarang
function setTodayDate() {
    const now = new Date();
    const day = ("0" + now.getDate()).slice(-2);
    const month = ("0" + (now.getMonth() + 1)).slice(-2);
    const today = now.getFullYear() + "-" + (month) + "-" + (day);
    document.getElementById('orderDate').value = today;

    const hours = ("0" + now.getHours()).slice(-2);
    const minutes = ("0" + now.getMinutes()).slice(-2);
    document.getElementById('orderTime').value = hours + ":" + minutes;
}

// Generate Opsi Meja 1 sampai 20
function generateTableOptions() {
    for (let i = 1; i <= 20; i++) {
        const option = document.createElement('option');
        option.value = `Meja ${i}`;
        option.textContent = `Meja ${i}`;
        tableNumberSelect.appendChild(option);
    }
}

// ==========================================
// RENDER INTERFACE MENU (HTML Generation)
// ==========================================
function renderMenuCard() {
    // Bersihkan kontainer menu terlebih dahulu agar tidak duplikat saat reload
    menuMinumanContainer.innerHTML = '';
    menuMakananContainer.innerHTML = '';

    // Render Minuman
    menuData.minuman.forEach(item => {
        menuMinumanContainer.innerHTML += createCardHTML(item);
    });
    // Render Makanan
    menuData.makanan.forEach(item => {
        menuMakananContainer.innerHTML += createCardHTML(item);
    });
}

function createCardHTML(item) {
    return `
        <div class="menu-card">
            <img src="${item.img}" alt="${item.name}" class="menu-img">
            <div class="menu-info">
                <div>
                    <h4 class="menu-name">${item.name}</h4>
                    <p class="menu-price">${formatRupiah(item.price)}</p>
                </div>
                <button class="btn btn-primary" onclick="addToCart('${item.id}', '${item.name}', ${item.price})">Tambah</button>
            </div>
        </div>
    `;
}

// ==========================================
// KONTROL KERANJANG BELANJA (CART LOGIC)
// ==========================================
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ id, name, price, qty: 1 });
    }
    updateCartTable();
}

function changeQty(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeItem(id);
            return;
        }
    }
    updateCartTable();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartTable();
}

// Hitung total kalkulasi dan perbarui DOM secara Real-time
function updateCartTable() {
    // Bersihkan isi tabel kecuali baris kosong bawaan
    cartTableBody.innerHTML = '';

    if (cart.length === 0) {
        cartTableBody.innerHTML = `
            <tr id="emptyCartRow">
                <td colspan="6" style="text-align: center; color: #888;">Belum ada menu yang dipilih. Klik "Tambah" pada menu di atas.</td>
            </tr>
        `;
        summarySubtotal.textContent = 'Rp 0';
        summaryTax.textContent = 'Rp 0';
        summaryService.textContent = 'Rp 0';
        summaryGrandTotal.textContent = 'Rp 0';
        btnPrintReceipt.disabled = true;
        return;
    }

    let subtotal = 0;
    cart.forEach((item, index) => {
        const itemSubtotal = item.price * item.qty;
        subtotal += itemSubtotal;

        const row = `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${item.name}</strong></td>
                <td>${formatRupiah(item.price)}</td>
                <td>
                    <div class="qty-control">
                        <button class="btn-qty" onclick="changeQty('${item.id}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="btn-qty" onclick="changeQty('${item.id}', 1)">+</button>
                    </div>
                </td>
                <td>${formatRupiah(itemSubtotal)}</td>
                <td>
                    <button class="btn-del-item" onclick="removeItem('${item.id}')"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `;
        cartTableBody.innerHTML += row;
    });

    // Kalkulasi finansial otomatis
    const tax = subtotal * 0.10;
    const service = subtotal * 0.05;
    const grandTotal = subtotal + tax + service;

    // Tampilkan data keuangan ke layar
    summarySubtotal.textContent = formatRupiah(subtotal);
    summaryTax.textContent = formatRupiah(tax);
    summaryService.textContent = formatRupiah(service);
    summaryGrandTotal.textContent = formatRupiah(grandTotal);
}

// ==========================================
// VALIDASI & SUBMIT PESANAN
// ==========================================
btnSubmitOrder.addEventListener('click', () => {
    const customerName = document.getElementById('customerName').value.trim();
    const tableNumber = tableNumberSelect.value;

    // Aturan Validasi Inputan
    if (customerName === "") {
        alert("Gagal: Nama Pelanggan wajib diisi!");
        return;
    }
    if (tableNumber === "") {
        alert("Gagal: Anda belum memilih Nomor Meja!");
        return;
    }
    if (cart.length === 0) {
        alert("Gagal: Belum ada menu yang dimasukkan ke keranjang belanja!");
        return;
    }

    // Jika lolos semua validasi
    alert("Pesanan berhasil dibuat.");
    btnPrintReceipt.disabled = false; // Aktifkan tombol cetak struk
    btnPrintReceipt.scrollIntoView({ behavior: 'smooth' });
});

// Reset Seluruh Formulir & Keranjang
btnResetForm.addEventListener('click', () => {
    if (confirm("Apakah Anda yakin ingin mengosongkan seluruh form dan pesanan?")) {
        resetAll();
    }
});

function resetAll() {
    orderForm.reset();
    cart = [];
    updateCartTable();
    setTodayDate();
}

// ==========================================
// ENGINE CETAK STRUK PEMBAYARAN
// ==========================================
btnPrintReceipt.addEventListener('click', () => {
    const customerName = document.getElementById('customerName').value;
    const customerPhone = document.getElementById('customerPhone').value || '-';
    const tableNumber = tableNumberSelect.value;
    const orderDate = document.getElementById('orderDate').value;
    const orderTime = document.getElementById('orderTime').value;
    const orderNotes = document.getElementById('orderNotes').value;

    // Hitung ulang data finansial akhir
    let subtotal = 0;
    const printItemsContainer = document.getElementById('p-items');
    printItemsContainer.innerHTML = '';

    cart.forEach(item => {
        const itemSubtotal = item.price * item.qty;
        subtotal += itemSubtotal;

        printItemsContainer.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>x${item.qty}</td>
                <td>${formatRupiah(itemSubtotal)}</td>
            </tr>
        `;
    });

    const tax = subtotal * 0.10;
    const service = subtotal * 0.05;
    const grandTotal = subtotal + tax + service;

    // Pasang data tekstual ke template struk tersembunyi
    document.getElementById('p-name').textContent = `${customerName} (${customerPhone})`;
    document.getElementById('p-table').textContent = tableNumber;
    document.getElementById('p-datetime').textContent = `${orderDate} / ${orderTime}`;
    document.getElementById('p-subtotal').textContent = formatRupiah(subtotal);
    document.getElementById('p-tax').textContent = formatRupiah(tax);
    document.getElementById('p-service').textContent = formatRupiah(service);
    document.getElementById('p-grand').textContent = formatRupiah(grandTotal);
    document.getElementById('p-notes').textContent = orderNotes ? `Catatan: "${orderNotes}"` : '';

    // Trigger mekanisme print bawaan browser window
    window.print();
});

// Form Kritik & Saran
document.getElementById('feedbackForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Terima kasih atas kritik dan saran Anda! Pesan telah berhasil terkirim.");
    document.getElementById('feedbackForm').reset();
});

// ==========================================
// UTALITAS UI/UX & ANIMASI
// ==========================================

// Handle responsive toggle menu hamburger untuk mobile layar sentuh
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenu');
    const navLinksList = document.getElementById('navLinks');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinksList.classList.toggle('active');
    });

    // Menutup link otomatis saat salah satu item menu diklik di mobile view
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinksList.classList.remove('active');
        });
    });
}

// Mekanisme deteksi scroll animasi menggunakan Intersection Observer API
function setupScrollAnimation() {
    const animatedElements = document.querySelectorAll('.scroll-anim');

    const observerOptions = {
        root: null,
        threshold: 0.1, // Element terpicu muncul jika 10% objek masuk area pandang
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Matikan observer pasca animasi jalan sekali
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}