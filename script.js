const removeItem = document.getElementById("btn1");
const addItem = document.getElementById("btn2");
const CartItemsCount = document.getElementById("point");
const ItemsCount = document.getElementById("count");
const addToCart = document.getElementById("addCart");
let CartCount = 0;
let ItemCount = 1;

const price = document.getElementById("price")
let price1 = 45;

addToCart.onclick = function AddToCart() {
    CartCount++;
    CartItemsCount.textContent = CartCount;

    if (CartCount > 1) {
        alert("Item is already added to cart")
        CartCount = 1;
        CartItemsCount.textContent = CartCount;
    }
}

addItem.onclick = function AddUp() {
    ItemCount++;
    ItemsCount.textContent = ItemCount;
    price1 = price1 + 45;
    price.textContent = '$' + price1;
}

removeItem.onclick = function RemoveItem() {
    ItemCount--;
    ItemsCount.textContent = ItemCount;
    price1 = price1 - 45;
    price.textContent = "$" + price1;

    if (ItemCount < 1) {
        alert("You can't order a negative amount of products. We won't just give it for free, mate.")
        ItemCount = 1;
        ItemsCount.textContent = ItemCount
        price1 = 45;
        price.textContent = "$" + price1
    }
}