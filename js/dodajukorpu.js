const buttons = document.querySelectorAll(".buy-btn");
const message = document.getElementById("message");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const productDiv = button.closest(".product");
    const name = productDiv.dataset.name;
    const price = productDiv.dataset.price;

    
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    
    cart.push({ name, price });

    
    localStorage.setItem("cart", JSON.stringify(cart));

    
    message.textContent = `${name} je dodat u korpu!`;
    message.style.color = "green";

    setTimeout(() => {
      message.textContent = "";
    }, 2000);
  });
});
