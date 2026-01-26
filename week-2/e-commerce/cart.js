import { getProductById, checkStock } from './product.js';

let cartItems = [];

// TODO: Implement these functions

export function addToCart(productId,quantity){
  let product=getProductById(productId);
  if(!product)return "Product not found";
  if(!checkStock(productId,quantity))return "Stock not available";

  let item=cartItems.find(i=>i.productId===productId);
  if(item)item.quantity+=quantity;
  else cartItems.push({productId,quantity});
  return "Added to cart";
}

export function removeFromCart(productId){
  cartItems=cartItems.filter(i=>i.productId!==productId);
  return "Item removed";
}

export function updateQuantity(productId,newQuantity){
  if(!checkStock(productId,newQuantity))return "Stock not available";
  let item=cartItems.find(i=>i.productId===productId);
  if(item)item.quantity=newQuantity;
  return "Quantity updated";
}

export function getCartItems(){
  return cartItems.map(i=>{
    let p=getProductById(i.productId);
    return {...p,quantity:i.quantity};
  });
}

export function getCartTotal(){
  return getCartItems().reduce((t,i)=>t+i.price*i.quantity,0);
}

export function clearCart(){
  cartItems=[];
}
