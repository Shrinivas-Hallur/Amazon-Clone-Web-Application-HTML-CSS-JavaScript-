// // import { validDeliveryOption } from "./deliveryoptions";
// import { validDeliveryOption } from "./deliveryoptions.js";
// import {cart} from './cart-class.js'
// export {cart};

// // export let cart;

// loadFromStorage();

// export function loadFromStorage(){
//     cart=JSON.parse(localStorage.getItem('cart'));
// if(!cart){
//    cart= [
//     {
//         productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//         quantity:2,
//         deliveryOptionId: 1
//     },
//     {
//         productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
//         quantity:1,
//         deliveryOptionId: 2
//     }
//     ];
//     savetostorage();
// }
// };

// // export function getcart(){
// //     return cart;
// // }

// export function savetostorage(){
//     localStorage.setItem('cart',JSON.stringify(cart))
// }

// export function addtocart(productId){
//     let matchingitem;
//     cart.forEach((cartItem)=>{
//         if(productId===cartItem.productId){
//             matchingitem=cartItem;
//             }
//         });

//         if(matchingitem){
//             matchingitem.quantity+=1;
//         }else{
//             cart.push({
//                 productId:productId,
//                 quantity:1,
//                 deliveryOptionId: 1
//             });
//         }
//         savetostorage();
// }

// export function removecart(productId){
//     const newcart=[];
//     cart.forEach((cartItem)=>{
//         if(cartItem.productId !==productId){
//             newcart.push(cartItem);
//         }
//     });
//     cart=newcart;

//     savetostorage();
// }

// export function calculateCartQuantity() {
//     let cartQuantity = 0;
  
//     cart.forEach(
//         (cartItem) => {
//       cartQuantity += cartItem.quantity;
//     });
  
//     return cartQuantity;
// }

// export function updateQuantity(productId, newQuantity) {
//     let matchingItem;
  
//     cart.forEach((cartItem) => {
//       if (productId === cartItem.productId) {
//         matchingItem = cartItem;
//       }
//     });
  
//     matchingItem.quantity = newQuantity;
  
//     savetostorage();
//   }

// export function updateDeliveryOption(productId,deliveryOptionId){
//     let matchingitem;
//     // let foundItem=false;
//     cart.forEach((cartItem)=>{
//         if(cartItem.productId===productId){
//             matchingitem=cartItem;
//             // foundItem=true;
//             }
//         });
        
//   if (!matchingitem) {
//     return;
//   }

//    if (!validDeliveryOption(deliveryOptionId)) {
//        return;
//   }
// matchingitem.deliveryOptionId=deliveryOptionId;
// savetostorage();
// }

// // export function updateDeliveryOption(productId, deliveryOptionId) {
// //   let foundItem = false;

// //   cart.forEach(cartItem => {
// //     if (cartItem.productId === productId) {
// //       foundItem = true;

// //       if (!validDeliveryOption(deliveryOptionId)) {
// //         return;
// //       }

// //       cartItem.deliveryOptionId = deliveryOptionId;
// //     }
// //   });

// //   if (foundItem) {
// //     saveToStorage();
// //   }
// // }

// // // import { cart } from './cart-class.js';

// // // export { cart };

// // // // Backward-compatible function for Jasmine tests
// // // export function loadFromStorage() {
// // //   cart.loadFromStorage();
// // // }

// // // export function addToCart(productId) {
// // //   cart.addToCart(productId);
// // // }

// // // export function removeCart(productId) {
// // //   cart.removecart(productId);
// // // }

// // // export function calculateCartQuantity() {
// // //   return cart.calculateCartQuantity();
// // // }

// // // export function updateQuantity(productId, newQuantity) {
// // //   cart.updateQuantity(productId, newQuantity);
// // // }

// // // export function updateDeliveryOption(productId, deliveryOptionId) {
// // //   cart.updateDeliveryOption(productId, deliveryOptionId);
// // // }


// // import { cart } from './cart-class.js';

// // export { cart };

// // export function loadFromStorage() {
// //   cart.loadFromStorage();
// // }

// // export function addToCart(productId) {
// //   cart.addToCart(productId);
// // }

// // export function removecart(productId) {
// //   cart.removecart(productId);
// // }

// // export function calculateCartQuantity() {
// //   return cart.calculateCartQuantity();
// // }

// // export function updateQuantity(productId, quantity) {
// //   cart.updateQuantity(productId, quantity);
// // }

// // export function updateDeliveryOption(productId, deliveryOptionId) {
// //   cart.updateDeliveryOption(productId, deliveryOptionId);
// // }

import { cart } from '../../data/cart-class.js';

describe('Cart class', () => {

  beforeEach(() => {
    spyOn(localStorage, 'setItem');
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify([]));
    cart.loadFromStorage();
  });

  describe('addToCart', () => {
    it('adds a new product', () => {
      cart.addToCart('p1');

      expect(cart.cartItems.length).toBe(1);
      expect(cart.cartItems[0].productId).toBe('p1');
      expect(cart.cartItems[0].quantity).toBe(1);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    });

    it('increments quantity if product exists', () => {
      cart.cartItems = [{
        productId: 'p1',
        quantity: 1,
        deliveryOptionId: 1
      }];

      cart.addToCart('p1');

      expect(cart.cartItems[0].quantity).toBe(2);
    });
  });

  describe('removecart', () => {
    it('removes product from cart', () => {
      cart.cartItems = [{
        productId: 'p1',
        quantity: 1,
        deliveryOptionId: 1
      }];

      cart.removecart('p1');

      expect(cart.cartItems.length).toBe(0);
    });

    it('does nothing if product not found', () => {
      cart.cartItems = [{
        productId: 'p1',
        quantity: 1,
        deliveryOptionId: 1
      }];

      cart.removecart('p2');

      expect(cart.cartItems.length).toBe(1);
    });
  });

  describe('updateDeliveryOption', () => {
    it('updates delivery option if valid', () => {
      cart.cartItems = [{
        productId: 'p1',
        quantity: 1,
        deliveryOptionId: 1
      }];

      cart.updateDeliveryOption('p1', 2);

      expect(cart.cartItems[0].deliveryOptionId).toBe(2);
    });

    it('does nothing if product not found', () => {
      cart.cartItems = [{
        productId: 'p1',
        quantity: 1,
        deliveryOptionId: 1
      }];

      cart.updateDeliveryOption('p2', 2);

      expect(cart.cartItems[0].deliveryOptionId).toBe(1);
    });
  });

  describe('calculateCartQuantity', () => {
    it('calculates total quantity', () => {
      cart.cartItems = [
        { productId: 'p1', quantity: 2, deliveryOptionId: 1 },
        { productId: 'p2', quantity: 3, deliveryOptionId: 1 }
      ];

      expect(cart.calculateCartQuantity()).toBe(5);
    });
  });

});

// export function loadCart(fun){
//   const xhr=new XMLHttpRequest();

//   xhr.addEventListener('load',()=>{
//     console.log(xhr.response);
    
//     // console.log('load products');

//     fun();
//   });
//   xhr.open('GET','https://supersimplebackend.dev/cart');
//   xhr.send();
// }


