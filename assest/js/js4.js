let shippingCost
let totalPrice = 260
if (totalPrice < 100) {
    shippingCost = "20000 Toman"
    console.log(shippingCost)
}
else if (totalPrice >= 100 && totalPrice <= 200) {
    shippingCost = "10000 Toman"
    console.log(shippingCost)
}
else {
    shippingCost = "Free"
    console.log(shippingCost)
}
