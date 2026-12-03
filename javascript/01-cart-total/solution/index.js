//base data;
const cart = [
  { name: "Espresso", price: 6.5, quantity: 2 },
  { name: "Cappuccino", price: 12, quantity: 1 },
  { name: "Pão de queijo", price: 4.25, quantity: 3 },
];

function formatBRL(value){
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}
function cartTotal(cartItem) {
  return cartItem.price * cartItem.quantity;
}
function allCartsTotal(carts) {
  let sum = 0; 
  for (const cartItem of carts) {
    sum += cartTotal(cartItem);
  }
  return sum;
}
for (const cartItem of cart) {
  console.log(`Item: ${cartItem.name} | Total: ${formatBRL(cartTotal(cartItem))}`);
}
console.log(`Total do carrinho: ${formatBRL(allCartsTotal(cart))}`);