function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItemsDiv = document.getElementById("cartItems");
  cartItemsDiv.innerHTML = "";

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Korpa je prazna.</p>";
    return;
  }

  cart.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");



    const info = document.createElement("div");
    info.classList.add("cart-item-info");

    const name = document.createElement("p");
    name.classList.add("cart-item-name");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.classList.add("cart-item-price");
    price.textContent = `Cena: ${item.price}`;

    info.appendChild(name);
    info.appendChild(price);

    div.appendChild(info);

    cartItemsDiv.appendChild(div);
  });
}


renderCart();


document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const adresa = document.getElementById("adresa").value.trim();
    const telefon = document.getElementById("telefon").value.trim();

    
    if (!name || !email || !subject || !message || !adresa || !telefon) {
      alert("Molimo popunite sva polja pre slanja forme!");
      event.preventDefault();
    } else {
      alert("Forma je uspešno poslata!");
      
      localStorage.clear();
    }
  });
