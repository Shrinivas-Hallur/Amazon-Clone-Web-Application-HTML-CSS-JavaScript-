// // import { addtocart,cart, loadFromStorage } from "../../data/cart.js";

// // describe('TestSuite : addtocart',()=>{
// //     it('adds an existing product to the cart', ()=>{
// //         spyOn(localStorage,'setItem');

// //         spyOn(localStorage,'getItem').and.callFake(()=>{
// //             return JSON.stringify([{
// //                 productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
// //                 quantity:1,
// //                 deliveryOptionId:'1'
// //             }]);
// //         });
// //         console.log(localStorage.getItem('cart'));
// //         loadFromStorage();
// //         addtocart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
// //         expect(cart.length).toEqual(1);
// //         expect(localStorage.setItem).toHaveBeenCalledTimes(1);
// //         expect(cart[0].productId);
// //         expect(cart[0].quantity).toEqual(2);

// //     });

// //     it('adds a new product to the cart',()=>{
// //         spyOn(localStorage,'setItem');
        
// //         spyOn(localStorage,'getItem').and.callFake(()=>{
// //             return JSON.stringify([]);
// //         });
// //         console.log(localStorage.getItem('cart'));
// //         loadFromStorage();
// //         addtocart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
// //         expect(cart.length).toEqual(1);
// //         expect(localStorage.setItem).toHaveBeenCalledTimes(1);
// //         expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
// //         expect(cart[0].quantity).toEqual(1);

// //         expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
// //             productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
// //             quantity: 1,
// //             deliveryOptionId: 1
// //         }]))
// //     });
// // });



// // import {addtocart, cart, loadFromStorage, removecart, updateDeliveryOption} from '../../data/cart.js';
// import { cart } from "../../data/cart-class.js";
// describe('test suite: addToCart', () => {
//   // it('adds an existing product to the cart', () => {
//   beforeEach(()=>{
//     spyOn(localStorage, 'setItem');
//   });
//   it('adds an existing product to the cart', () => {
//     // spyOn(localStorage, 'getItem').and.callFake(() => {
//     //   return JSON.stringify([{
//     //     productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//     //     quantity: 1,
//     //     deliveryOptionId: '1'
//     //   }]);
//     // });
//     // loadFromStorage();
//      cart.cartItems = [{
//       productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//       quantity: 1,
//       deliveryOptionId: '1'
//     }];
//     // addtocart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     // expect(cart.length).toEqual(1);
//     cart.addtocart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     expect(cart.cartItems.length).toEqual(1);
//     expect(localStorage.setItem).toHaveBeenCalledTimes(1);
//     expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
//       productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//       quantity: 2,
//       deliveryOptionId: '1'
//     }]));
//     // expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     // expect(cart[0].quantity).toEqual(2);
//       expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     expect(cart.cartItems[0].quantity).toEqual(2);
//   });

//   it('adds a new product to the cart', () => {
//     // spyOn(localStorage, 'setItem');
//     // spyOn(localStorage, 'getItem').and.callFake(() => {
//     //   return JSON.stringify([]);
//     // });
//     // loadFromStorage();
//     cart.cartItems = [];
//     // addtocart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     // expect(cart.length).toEqual(1);
//     cart.addtocart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     expect(cart.cartItems.length).toEqual(1);
//     expect(localStorage.setItem).toHaveBeenCalledTimes(1);
//     expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
//       productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//       quantity: 1,
//       deliveryOptionId: 1
//     }]));
//     // expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     // expect(cart[0].quantity).toEqual(1);
//     expect(cart.cartItems[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     expect(cart.cartItems[0].quantity).toEqual(1);
//   });
// });

// describe('test suite: removecart', () => {
//   beforeEach(() => {
//     spyOn(localStorage, 'setItem');
//   });

//   it('removes a product from the cart', () => {
//     spyOn(localStorage, 'getItem').and.callFake(() => {
//       return JSON.stringify([{
//         productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//         quantity: 1,
//         deliveryOptionId: '1'
//       }]);
//     });
//     loadFromStorage();

//     removecart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     expect(cart.length).toEqual(0);
//     expect(localStorage.setItem).toHaveBeenCalledTimes(1);
//     expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([]));
//   });

//   it('does nothing if product is not in the cart', () => {
//     spyOn(localStorage, 'getItem').and.callFake(() => {
//       return JSON.stringify([{
//         productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//         quantity: 1,
//         deliveryOptionId: '1'
//       }]);
//     });
//     loadFromStorage();

//     removecart('does-not-exist');
//     expect(cart.length).toEqual(1);
//     expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     expect(cart[0].quantity).toEqual(1);
//     expect(localStorage.setItem).toHaveBeenCalledTimes(1);
//     expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
//       productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//       quantity: 1,
//       deliveryOptionId: '1'
//     }]));
//   });

//   });

//   describe('test suite: updateDeliveryOption', () => {
//   beforeEach(() => {
//     spyOn(localStorage, 'setItem');
//   });

//   it('updates the delivery option', () => {
//     spyOn(localStorage, 'getItem').and.callFake(() => {
//       return JSON.stringify([{
//         productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//         quantity: 1,
//         deliveryOptionId: '1'
//       }]);
//     });
//     loadFromStorage();

//     updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', '3');
//     expect(cart.length).toEqual(1);
//     expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     expect(cart[0].quantity).toEqual(1);
//     expect(cart[0].deliveryOptionId).toEqual('3');
//     expect(localStorage.setItem).toHaveBeenCalledTimes(1);
//     expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
//       productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//       quantity: 1,
//       deliveryOptionId: '3'
//     }]));
//   });

//   it('does nothing if the product is not in the cart', () => {
//     spyOn(localStorage, 'getItem').and.callFake(() => {
//       return JSON.stringify([{
//         productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//         quantity: 1,
//         deliveryOptionId: '1'
//       }]);
//     });
//     loadFromStorage();

//     updateDeliveryOption('does-not-exist', '3');
//     expect(cart.length).toEqual(1);
//     expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     expect(cart[0].quantity).toEqual(1);
//     expect(cart[0].deliveryOptionId).toEqual('1');
//     expect(localStorage.setItem).toHaveBeenCalledTimes(0);
//   });


//     it('does nothing if the delivery option does not exist', () => {
//       spyOn(localStorage, 'getItem').and.callFake(() => {
//         return JSON.stringify([{
//         productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//         quantity: 1,
//         deliveryOptionId: '1'
//       }]);
//     });
//     loadFromStorage();

//     updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', 'does-not-exist');
//     expect(cart.length).toEqual(1);
//     expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
//     expect(cart[0].quantity).toEqual(1);
//     expect(cart[0].deliveryOptionId).toEqual('1');
//     expect(localStorage.setItem).toHaveBeenCalledTimes(0);
//   });
// });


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
    it('removes a product from the cart', () => {
      cart.cartItems = [{
        productId: 'p1',
        quantity: 1,
        deliveryOptionId: 1
      }];

      cart.removecart('p1');

      expect(cart.cartItems.length).toBe(0);
    });

    it('does nothing if product is not in the cart', () => {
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
    it('updates delivery option when valid', () => {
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

    it('does nothing if delivery option is invalid', () => {
      cart.cartItems = [{
        productId: 'p1',
        quantity: 1,
        deliveryOptionId: 1
      }];

      cart.updateDeliveryOption('p1', 'invalid');

      expect(cart.cartItems[0].deliveryOptionId).toBe(1);
    });
  });

  describe('calculateCartQuantity', () => {
    it('returns total quantity', () => {
      cart.cartItems = [
        { productId: 'p1', quantity: 2, deliveryOptionId: 1 },
        { productId: 'p2', quantity: 3, deliveryOptionId: 1 }
      ];

      expect(cart.calculateCartQuantity()).toBe(5);
    });
  });

});

