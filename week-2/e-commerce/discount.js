// Available coupons
const coupons = {
  'WELCOME10': { type: 'percentage', value: 10, minAmount: 1000 },
  'FLAT500': { type: 'flat', value: 500, minAmount: 5000 },
  'ELECTRONICS20': { type: 'percentage', value: 20, minAmount: 10000, category: 'electronics' }
};

// TODO: Implement these functions

export function validateCoupon(couponCode,cartTotal,cartItems){
  let c=coupons[couponCode];
  if(!c)return {valid:false,message:"Invalid coupon"};
  if(cartTotal<c.minAmount)return {valid:false,message:"Minimum amount not met"};
  if(c.category){
    let ok=cartItems.some(i=>i.category===c.category);
    if(!ok)return {valid:false,message:"Category not applicable"};
  }
  return {valid:true,message:"Coupon applied"};
}

export function calculateDiscount(couponCode,cartTotal){
  let c=coupons[couponCode];
  if(c.type==="percentage")return cartTotal*(c.value/100);
  return c.value;
}

export function applyDiscount(cartTotal,couponCode,cartItems){
  let v=validateCoupon(couponCode,cartTotal,cartItems);
  if(!v.valid)return {originalTotal:cartTotal,discount:0,finalTotal:cartTotal,message:v.message};
  let d=calculateDiscount(couponCode,cartTotal);
  return {originalTotal:cartTotal,discount:d,finalTotal:cartTotal-d,message:v.message};
}
