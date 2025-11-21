const cartIcon = document.querySelector("#cart-icon");
const cart = document.querySelector(".cart");
const cartClose = document.querySelector("#cart-close");
const cartContent = document.querySelector(".cart-content");

// === Buka dan tutup cart ===
cartIcon.addEventListener("click", () => cart.classList.add("active"));
cartClose.addEventListener("click", () => cart.classList.remove("active"));

// === Fungsi menambahkan produk ke cart ===
const addToCart = (productBox) => {
  const productImgSrc = productBox.querySelector("img").src;
  const productTitle = productBox.querySelector(".card-title").textContent.trim();
  const productPrice = productBox.querySelector(".card-price").textContent.trim();

  // 🔹 Cegah duplikasi
  const cartItems = cartContent.querySelectorAll(".cart-product-title");
  for (let item of cartItems) {
    if (item.textContent.trim() === productTitle) {
      alert("This item is already in the cart.");
      return;
    }
  }

  // 🔹 Buat elemen baru
  const cartBox = document.createElement("div");
  cartBox.classList.add("cart-box");
  cartBox.innerHTML = `
    <img src="${productImgSrc}" class="cart-img">
    <div class="cart-detail">
      <h2 class="cart-product-title">${productTitle}</h2>
      <span class="cart-price">${productPrice}</span>
      <div class="cart-quantity">
        <button id="decrement">-</button>
        <span class="number">1</span>
        <button id="increment">+</button>
      </div>
    </div>
    <i class="ri-delete-bin-line cart-remove"></i>
  `;

  cartContent.appendChild(cartBox);

  // 🔹 Fungsi hapus item
  cartBox.querySelector(".cart-remove").addEventListener("click", () => {
    cartBox.remove();
    updateTotalPrice();
  });

  // 🔹 Fungsi tambah / kurang quantity
  cartBox.querySelector(".cart-quantity").addEventListener("click", (event) => {
    const numberElement = cartBox.querySelector(".number");
    const decrementButton = cartBox.querySelector("#decrement");
    let quantity = parseInt(numberElement.textContent);

    if (event.target.id === "decrement" && quantity > 1) {
      quantity--;
      if (quantity === 1) {
        decrementButton.style.color = "#999";
      }
    } else if (event.target.id === "increment") {
      quantity++;
      decrementButton.style.color = "#333";
    }

    numberElement.textContent = quantity;
    updateTotalPrice();
  });

  // 🔹 Perbarui total setelah item ditambah
  updateTotalPrice();
};

// === Deteksi tombol cart di setiap produk ===
const cartButtons = document.querySelectorAll(".card-action-item button");
cartButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const tooltip = button.nextElementSibling;
    if (tooltip && tooltip.classList.contains("add-cart")) {
      const productBox = e.target.closest(".product-card");
      addToCart(productBox);
    }
  });
});

// === Fungsi menghitung total harga ===
const updateTotalPrice = () => {
  const totalPriceElement = document.querySelector(".total-price");
  const cartBoxes = cartContent.querySelectorAll(".cart-box");
  let total = 0;

  cartBoxes.forEach(cartBox => {
    const priceElement = cartBox.querySelector(".cart-price");
    const quantityElement = cartBox.querySelector(".number");

    // Ambil harga numerik dari teks seperti "$180.85"
    const price = parseFloat(priceElement.textContent.replace("$", ""));
    const quantity = parseInt(quantityElement.textContent);

    total += price * quantity;
  });

  // Format total ke 2 desimal
  totalPriceElement.textContent = `$${total.toFixed(2)}`;
};
