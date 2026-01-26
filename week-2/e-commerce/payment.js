import { reduceStock } from './product.js';
import { getCartItems, getCartTotal, clearCart } from './cart.js';
import { applyDiscount } from './discount.js';

// TODO: Implement these functions

export function processPayment(paymentMethod,couponCode=null){
  if(!validatePaymentMethod(paymentMethod))return {status:"failed",message:"Invalid payment method"};

  let items=getCartItems();
  let subtotal=getCartTotal();
  let discount=0,total=subtotal;

  if(couponCode){
    let d=applyDiscount(subtotal,couponCode,items);
    discount=d.discount;
    total=d.finalTotal;
  }

  items.forEach(i=>reduceStock(i.id,i.quantity));
  clearCart();

  return {
    orderId:generateOrderId(),
    items,
    subtotal,
    discount,
    total,
    paymentMethod,
    status:"success",
    message:"Order placed successfully"
  };
}

export function validatePaymentMethod(method){
  return ["card","upi","cod"].includes(method);
}

function generateOrderId(){
  return 'ORD' + Date.now();
}
