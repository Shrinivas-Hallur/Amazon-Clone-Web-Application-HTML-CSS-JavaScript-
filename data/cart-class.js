// import { validDeliveryOption } from "./deliveryoptions";
// import { validDeliveryOption } from "./deliveryoptions.js";

// import { loadFromStorage } from "./cart";

class Cart{ //class
    cartItems; //public
    #localStorageKey; //private

    constructor(localStorageKey){
        this.#localStorageKey=localStorageKey;
        this.#localStorageKey=localStorageKey;
        this.#localStorageKey=localStorageKey;

        this.#loadFromStorage();
        this.#loadFromStorage();
        this.#loadFromStorage();
    }


    #loadFromStorage(){
        this.cartItems=JSON.parse(localStorage.getItem(this.#localStorageKey));
        if(!this.cartItems){
            this.cartItems= [
            {
                productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity:2,
                deliveryOptionId: 1
            },
            {
                productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
                quantity:1,
                deliveryOptionId: 2
            }
            ];
            this.savetostorage();
        }
    }

    savetostorage(){
        localStorage.setItem(this.#localStorageKey,JSON.stringify(this.cartItems))
    }

    addtocart(productId){
    let matchingitem;
    this.cartItems.forEach((cartItem)=>{
        if(productId===cartItem.productId){
            matchingitem=cartItem;
            }
        });

        if(matchingitem){
            matchingitem.quantity+=1;
        }else{
            this.cartItems.push({
                productId:productId,
                quantity:1,
                deliveryOptionId: 1
            });
        }
        this.savetostorage();
    }

    removecart(productId){
        const newcart=[];
        this.cartItems.forEach((cartItem)=>{
        if(cartItem.productId !==productId){
            newcart.push(cartItem);
        }
        });
        this.cartItems=newcart;

        this.savetostorage();
    }

    updateDeliveryOption(productId,deliveryOptionId){
        let matchingitem;
        this.cartItems.forEach((cartItem)=>{
            if(productId===cartItem.productId){
                matchingitem=cartItem;
            }
        });
        
        if (!matchingitem) {
            return;
        }

        if (!validDeliveryOption(deliveryOptionId)) {
            return;
        }
        matchingitem.deliveryOptionId=deliveryOptionId;
        this.savetostorage();
    }

    updateQuantity(productId, newQuantity) {
        let matchingItem;
  
        this.cartItems.forEach((cartItem) => {
            if (productId === cartItem.productId) {
                matchingItem = cartItem;
            }
        });
  
        matchingItem.quantity = newQuantity;
  
        this.savetostorage();
    }

    calculateCartQuantity() {
        let cartQuantity = 0;
  
        this.cartItems.forEach(
            (cartItem) => {
            cartQuantity += cartItem.quantity;
        });
  
        return cartQuantity;
    }
}

//AFTER CRETAING CLASS

const cart=new Cart('cart-oop');
const businessCart=new Cart('cart-buisness');
const myOwnCart=new Cart('cart-myowncart');

// cart.#localStorageKey='test';
// cart.#loadFromStorage='test'


// cart.localStorageKey='cart-oop';
// businessCart.localStorageKey='cart-business';
// myOwnCart.localStorageKey='my-own-cart'

// cart.loadFromStorage();
// businessCart.loadFromStorage();
// myOwnCart.loadFromStorage();

console.log(cart);
console.log(businessCart);
console.log(myOwnCart);

console.log(businessCart instanceof Cart);
console.log(myOwnCart instanceof Cart);




//AFTER CREATING CLASS








// function Cart(localStorageKey){
//     const cart={
//     cartItems:undefined,

//     loadFromStorage(){
//         this.cartItems=JSON.parse(localStorage.getItem(localStorageKey));
//         if(!this.cartItems){
//             this.cartItems= [
//             {
//                 productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
//                 quantity:2,
//                 deliveryOptionId: 1
//             },
//             {
//                 productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
//                 quantity:1,
//                 deliveryOptionId: 2
//             }
//             ];
//             this.savetostorage();
//         }
//     },

//     savetostorage(){
//         localStorage.setItem(localStorageKey,JSON.stringify(this.cartItems))
//     },

//     addtocart(productId){
//         let matchingitem;
//         this.cartItems.forEach((cartItem)=>{
//             if(productId===cartItem.productId){
//                 matchingitem=cartItem;
//                 }
//             });

//             if(matchingitem){
//                 matchingitem.quantity+=1;
//             }else{
//                 this.cartItems.push({
//                     productId:productId,
//                     quantity:1,
//                     deliveryOptionId: 1
//                 });
//             }
//             this.savetostorage();
//     },

//     removecart(productId){
//         const newcart=[];
//         this.cartItems.forEach((cartItem)=>{
//         if(cartItem.productId !==productId){
//             newcart.push(cartItem);
//         }
//         });
//         this.cartItems=newcart;

//         this.savetostorage();
//     },

//     updateDeliveryOption(productId,deliveryOptionId){
//         let matchingitem;
//         this.cartItems.forEach((cartItem)=>{
//             if(productId===cartItem.productId){
//                 matchingitem=cartItem;
//             }
//         });
        
//         if (!matchingitem) {
//             return;
//         }

//         if (!validDeliveryOption(deliveryOptionId)) {
//             return;
//         }
//         matchingitem.deliveryOptionId=deliveryOptionId;
//         this.savetostorage();
//     },

//     updateQuantity(productId, newQuantity) {
//         let matchingItem;
  
//         this.cartItems.forEach((cartItem) => {
//             if (productId === cartItem.productId) {
//                 matchingItem = cartItem;
//             }
//         });
  
//         matchingItem.quantity = newQuantity;
  
//         this.savetostorage();
//     },

//     calculateCartQuantity() {
//         let cartQuantity = 0;
  
//         this.cartItems.forEach(
//             (cartItem) => {
//             cartQuantity += cartItem.quantity;
//         });
  
//         return cartQuantity;
//     }
//     }
//     return cart;
// }


//AFTER CREATING FUCNTION


// const cart=Cart('cart-oop');
// const businessCart=Cart('cart-business');

// cart.loadFromStorage();
// businessCart.loadFromStorage();

// console.log(cart);
// console.log(businessCart);

//AFTER CREATING FUCNTION

















