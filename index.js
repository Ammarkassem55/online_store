let category_nav_list = document.querySelector(".category_nav_list");
function Open_Categ_list() {
  category_nav_list.classList.toggle("active");
}
let cart = document.querySelector(".cart");
function Open_Close_Cart() {
  cart.classList.toggle("active");
}
let nav_links = document.querySelector(".nav_links");
function open_menu() {
  nav_links.classList.toggle("active");
}
fetch("product.json")
  .then((Response) => Response.json())
  .then((data) => {
    const addToCartButtons = document.querySelectorAll(".btn_add_cart");
    addToCartButtons.forEach((button) => {
      button.addEventListener("click", (event) => {
        const productId = event.target.getAttribute("data-id");
        const selectedProduct = data.find((product) => product.id == productId);
        addToCart(selectedProduct);
        const allMatchingButton = document.querySelectorAll(
          `.btn_add_cart[data-id ="${productId}"]`
        );
        allMatchingButton.forEach((btn) => {
          btn.classList.add("active");
          btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> item in cart`;
        });
      });
    });
  });
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ ...product, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}
function updateCart() {
  const CartItemsContainer = document.getElementById("cart_items");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const checkout_items = document.getElementById("checkout_items");
  let items_input = document.getElementById("items");
  let total_price_input = document.getElementById("total_price");
  let count_items = document.getElementById("count_items");
  if (checkout_items) {
    checkout_items.innerHTML = "";

    items_input.value = "";
    total_price_input.value = "";
    count_items.value = "";
  }
  var total_price = 0;
  var total_count = 0;

  CartItemsContainer.innerHTML = "";
  cart.forEach((item, index) => {
    let total_price_item = item.price * item.quantity;
    total_price += total_price_item;
    total_count += item.quantity;
    if (checkout_items) {
      items_input.value +=
        item.name +
        "  ----  " +
        "price : " +
        total_price_item +
        "  ---  " +
        "count : " +
        item.quantity +
        "\n";
      total_price_input.value = total_price + 20;
      count_items.value = total_count;
    }

    CartItemsContainer.innerHTML += `
     <div class="item_cart">
          <img src="${item.img}" alt="" />
          <div class="content">
            <h4>${item.name}</h4>
            <p class="price_cart">$${total_price_item}</p>
            <div class="quantity_control">
              <button class="decrease_quantity" data-index=${index}>-</button>
              <span class="quantity">${item.quantity}</span>
              <button class="increase_quantity" data-index=${index}>+</button>
            </div>
          </div>
          <button class="delete_item" data-index=${index}>
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
    `;
    if (checkout_items) {
      checkout_items.innerHTML += ` <div class="item_cart">
                <div class="image_name">
                  <img src="${item.img}" alt="" />
                  <div class="content">
                    <h4>${item.name}</h4>
                    <p class="price_cart">$${total_price_item}</p>
                    <div class="quantity_control">
                      <button class="decrease_quantity" data-index=${index}>-</button>
                      <span class="quantity">${item.quantity}</span>
                      <button class="increase_quantity" data-index=${index}>+</button>
                    </div>
                  </div>
                </div>
                <button class="delete_item" data-index=${index}>
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </div>`;
    }
  });
  const price_cart_total = document.querySelector(`.price_cart_total`);
  const count_item_cart = document.querySelector(`.count_item_cart`);
  const count_item_header = document.querySelector(`.count_item_header`);
  price_cart_total.innerHTML = `$ ${total_price}`;
  count_item_cart.innerHTML = total_count;
  count_item_header.innerHTML = total_count;
  if (checkout_items) {
    const subtotal_checkout = document.querySelector(".subtotal_checkout");
    const total_checkout = document.querySelector(".total_checkout");
    subtotal_checkout.innerHTML = `$ ${total_price}`;
    total_checkout.innerHTML = `$ ${total_price + 20}`;
  }

  const increaseButton = document.querySelectorAll(".increase_quantity");
  const decreaseButton = document.querySelectorAll(".decrease_quantity");
  increaseButton.forEach((button) => {
    button.addEventListener("click", (event) => {
      const itemIndex = event.target.getAttribute("data-index");
      increaseQuantity(itemIndex);
    });
  });
  decreaseButton.forEach((button) => {
    button.addEventListener("click", (event) => {
      const itemIndex = event.target.getAttribute("data-index");
      decreaseQuantity(itemIndex);
    });
  });
  const delteButtons = document.querySelectorAll(".delete_item");
  delteButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const ItemIndex = event.target
        .closest("button")
        .getAttribute("data-index");
      removeFromCart(ItemIndex);
    });
  });
}

function increaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}
function decreaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}
function removeFromCart(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const removeProduct = cart.splice(index, 1)[0];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
  updateButtonsState(removeProduct.id);
}
function updateButtonsState(productId) {
  const allMatchingButtons = document.querySelectorAll(
    `.btn_add_cart[data-id ="${productId}"]`
  );
  allMatchingButtons.forEach((button) => {
    button.classList.remove("active");
    button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> add to cart `;
  });
}
updateCart();
