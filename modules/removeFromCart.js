const cart = require("../data/cart");

function removeFromCart(id) {
    const index = cart.findIndex(p => p.id === id);

    if (index !== -1) {
        console.log(cart[index].name + " removed.");
        cart.splice(index, 1);
    } else {
        console.log("Product not in cart.");
    }
}

module.exports = removeFromCart;