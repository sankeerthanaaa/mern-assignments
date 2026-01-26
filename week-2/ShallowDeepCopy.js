/*Hands-On 1: Shallow Copy (Controlled Mutation Use Case)
-------------------------------------------------------
🧪 Given Data:*/
              const user = {
                id: 101,
                name: "Ravi",
                preferences: {
                  theme: "dark",
                  language: "en"
                }
              };

//🎯 Task
  //  1. Create a shallow copy of user
  let userCopy={...user}
  // 2. Change:
 //         i. name in the copied object
 userCopy.name='ramu'
  //        ii. preferences.theme in the copied object
  userCopy.preferences.theme='pink'
    //      iii .Log both original and copied objects
console.log("user:",user)
console.log("user copy:",userCopy)
      //    iv. Observe what changes and what doesn’t
      //we see that theme is changing in original and copy both rather than only in copied obj
//
//
//
//
//
//
//
//
//
//
//Hands-On 2: Deep Copy (Isolation & Safety Use Case)
//--------------------------------------------------
//
//🧪 Given Data:
const order={
  orderId:"ORD1001",
  customer:{
    name:"Anita",
    address:{
      city:"Hyderabad",
      pincode:500085
    }
  },
  items:[
    { product:"Laptop", price:70000 }
  ]
};

//🎯 Task:
//      1. Create a deep copy of order
const orderCopy=structuredClone(order);
//      2. Modify in copied object:
//            i. customer.address.city
orderCopy.customer.address.city="Bangalore";
//            ii. items[0].price
orderCopy.items[0].price=65000;
//            iii. Verify original object remains unchanged
console.log("original order:",order);
console.log("copied order:",orderCopy);
//we see that changes are only in copied object and original object remains unchanged
