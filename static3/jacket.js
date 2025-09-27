 // --- Sample product data ---
      const PRODUCTS = [
        {
          id: 1,
          name: 'Classic Bomber Jacket',
          category: 'bomber',
          price: 6999,
          desc: 'Lightweight bomber, breathable lining',
          img: './image3/p.jfif',
          new: true,
        },
        {
          id: 2,
          name: 'Urban Leather Jacket',
          category: 'leather',
          price: 15999,
          desc: 'Genuine leather with soft lining',
          img: './image3/p1.jfif',
          new: false,
        },
        {
          id: 3,
          name: 'Mountain Parka',
          category: 'parka',
          price: 11999,
          desc: 'Water-resistant parka for cold weather',
          img: './image3/p2.avif',
          new: true,
        },
        {
          id: 4,
          name: 'Comfy Hoodie Jacket',
          category: 'hoodie',
          price: 4499,
          desc: 'Casual hoodie with zip',
          img: './image3/p3.jfif',
          new: false,
        },
        {
          id: 5,
          name: 'Racer Bomber',
          category: 'bomber',
          price: 7499,
          desc: 'Slim-fit racer bomber',
          img: './image3/p5.jfif',
          new: false,
        },
        {
          id: 6,
          name: 'Heritage Leather',
          category: 'leather',
          price: 16999,
          desc: 'Premium stitched leather jacket',
          img: './image3/p4.jfif',
          new: true,
        },
      ];

      // --- Cart management using localStorage ---
      let CART = JSON.parse(localStorage.getItem('vip_cart') || '{}');

      function saveCart() {
        localStorage.setItem('vip_cart', JSON.stringify(CART));
        updateCartUI();
      }

      function addToCart(id) {
        const p = PRODUCTS.find((x) => x.id === id);
        if (!p) return;
        if (CART[id]) CART[id].qty++;
        else CART[id] = { ...p, qty: 1 };
        saveCart();
        showToast(`${p.name} added to cart`);
      }
      function removeFromCart(id) {
        delete CART[id];
        saveCart();
      }
      function setQty(id, qty) {
        if (qty <= 0) removeFromCart(id);
        else CART[id].qty = qty;
        saveCart();
      }

      function updateCartUI() {
        // count
        const count = Object.values(CART).reduce((s, i) => s + i.qty, 0);
        document.getElementById('cartCount').textContent = count;
        // total
        const total = Object.values(CART).reduce(
          (s, i) => s + i.price * i.qty,
          0
        );
        document.getElementById('cartTotal').textContent =
          total.toLocaleString();
        // cart items
        const container = document.getElementById('cartItems');
        if (!container) return;
        container.innerHTML = '';
        if (Object.keys(CART).length === 0) {
          container.innerHTML = '<p class="text-muted">Your cart is empty.</p>';
          return;
        }
        for (const id in CART) {
          const it = CART[id];
          const row = document.createElement('div');
          row.className =
            'd-flex align-items-center gap-3 mb-3 border-bottom pb-2';
          row.innerHTML = `
      <img src="${
        it.img
      }" style="width:72px;height:72px;object-fit:cover" class="rounded">
      <div class="flex-grow-1">
        <div class="fw-bold">${it.name}</div>
        <div class="small text-muted">${it.desc}</div>
      </div>
      <div class="text-end">
        <div class="mb-2 price">${(
          it.price * it.qty
        ).toLocaleString()} PKR</div>
        <div class="input-group input-group-sm" style="width:120px;margin-left:auto">
          <button class="btn btn-outline-secondary" onclick="setQty(${it.id}, ${
            it.qty - 1
          })">-</button>
          <input class="form-control text-center" style="max-width:48px" value="${
            it.qty
          }" onchange="setQty(${it.id}, parseInt(this.value)||1)">
          <button class="btn btn-outline-secondary" onclick="setQty(${it.id}, ${
            it.qty + 1
          })">+</button>
        </div>
        <button class="btn btn-outline-danger btn-sm  mt-2" onclick="removeFromCart(${
          it.id
        })">Remove</button>
      </div>
    `;
          container.appendChild(row);
        }
      }

      // --- Product rendering ---
      function renderProducts(list, containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';
        if (list.length === 0) {
          container.innerHTML =
            '<div class="col-12"><p class="text-muted">No products found.</p></div>';
          return;
        }
        for (const p of list) {
          const col = document.createElement('div');
          col.className = 'col-6 col-md-4 col-lg-3';
          col.innerHTML = `
      <div class="card product-card h-100">
        <img src="${
          p.img
        }" class="card-img-top" style="height:210px;object-fit:cover" alt="${
            p.name
          }">
        <div class="card-body d-flex flex-column">
          <h6 class="card-title">${p.name} ${
            p.new ? '<span class="badge badge-new ms-2">NEW</span>' : ''
          }</h6>
          <p class="small text-muted mb-2">${p.desc}</p>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <div class="price">${p.price.toLocaleString()} PKR</div>
            <div>
              <button class="btn btn-sm btn-outline-secondary me-1" onclick="quickView(${
                p.id
              })">View</button>
              <button class="btn btn-sm btn-primary" onclick="addToCart(${
                p.id
              })">Add</button>
            </div>
          </div>
        </div>
      </div>
    `;
          container.appendChild(col);
        }
      }

      // quick view (simple)
      function quickView(id) {
        const p = PRODUCTS.find((x) => x.id === id);
        if (!p) return alert('Product not found');
        alert(p.name + '\n\n' + p.desc + '\nPrice: ' + p.price + ' PKR');
      }

      // filters & search
      function applyFilters() {
        const q = document
          .getElementById('searchBox')
          .value.trim()
          .toLowerCase();
        const cat = document.getElementById('categoryFilter').value;
        let filtered = PRODUCTS.filter(
          (p) => cat === 'all' || p.category === cat
        );
        if (q)
          filtered = filtered.filter((p) =>
            (p.name + ' ' + p.desc).toLowerCase().includes(q)
          );
        renderProducts(filtered, 'productGrid');
      }

      // new arrivals render
      function renderNew() {
        const arr = PRODUCTS.filter((p) => p.new);
        renderProducts(arr, 'newGrid');
      }

      // init
      document.addEventListener('DOMContentLoaded', () => {
        renderProducts(PRODUCTS, 'productGrid');
        renderNew();
        updateCartUI();
        document
          .getElementById('searchBtn')
          .addEventListener('click', applyFilters);
        document.getElementById('searchBox').addEventListener('keyup', (e) => {
          if (e.key === 'Enter') applyFilters();
        });
        document
          .getElementById('categoryFilter')
          .addEventListener('change', applyFilters);
        document.querySelectorAll('.category-btn').forEach((b) =>
          b.addEventListener('click', () => {
            document.getElementById('categoryFilter').value = b.dataset.cat;
            applyFilters();
          })
        );
        document.getElementById('subBtn').addEventListener('click', () => {
          const em = document.getElementById('subEmail').value;
          if (!em) return;
          document.getElementById('subMsg').style.display = 'block';
          document.getElementById('subMsg').className = 'text-success';
          document.getElementById('subMsg').innerText =
            'Subscribed — thank you!';
          document.getElementById('subEmail').value = '';
        });
      });

      // toast helper
      function showToast(msg) {
        const el = document.createElement('div');
        el.className = 'toast align-items-center text-bg-dark border-0';
        el.style.position = 'fixed';
        el.style.right = '20px';
        el.style.bottom = '20px';
        el.style.zIndex = 9999;
        el.innerHTML = `<div class="d-flex"><div class="toast-body">${msg}</div><button class="btn-close btn-close-white me-2 m-auto" onclick="this.parentElement.parentElement.remove()"></button></div>`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 2200);
      }

      function check(){
        alert('Your Order Is Complete!Wait For Delivery');
        window.location.href='index.html';
      }