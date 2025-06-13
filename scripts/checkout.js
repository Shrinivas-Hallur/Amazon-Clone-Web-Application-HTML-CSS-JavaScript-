import {cart,removecart,calculateCartQuantity,updateQuantity} from '../data/cart.js';
import { products } from '../data/products.js';
import { formatcurrency } from './utils/money.js';
import { savetostorage } from '../data/cart.js';
// import { updateQuantity } from '../data/cart.js';
// import { removecart } from '../data/cart.js';


let cartsummaryhtml='';

cart.forEach((cartItem)=>{
    const productId=cartItem.productId;

    let matchingproduct;
    products.forEach((product)=>{
        if(product.id===productId){
            matchingproduct=product;
        }
    });

    // console.log(matchingproduct);

    cartsummaryhtml+=`
    <div class="cart-item-container 
        js-cart-item-container-${matchingproduct.id}">
        <div class="delivery-date">
            Delivery date: Tuesday, June 21
        </div>

        <div class="cart-item-details-grid">
            <img class="product-image"
            src="${matchingproduct.image}">

            <div class="cart-item-details">
                <div class="product-name">
                    ${matchingproduct.name}
                </div>
                <div class="product-price">
                    $${formatcurrency(matchingproduct.priceCents)}
                </div>
                <div class="product-quantity">
                    <span>
                    Quantity: <span class="quantity-label js-quantity-label-${matchingproduct.id}">${cartItem.quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary js-update-link"
                        data-product-id="${matchingproduct.id}">
                        Update
                    </span>
                    <input class="quantity-input js-quantity-input-${matchingproduct.id}">
                    
                    <span class="save-quantity-link link-primary js-save-link"
                        data-product-id="${matchingproduct.id}">
                        save
                    </span>
                    <span class="delete-quantity-link link-primary js-delete-link"
                        data-product-id="${matchingproduct.id}">
                        Delete
                    </span>
                </div>
            </div>

            <div class="delivery-options">
                <div class="delivery-options-title">
                    Choose a delivery option:
                </div>
                <div class="delivery-option">
                    <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-${matchingproduct.id}">
                    <div>
                        <div class="delivery-option-date">
                            Tuesday, June 21
                        </div>
                        <div class="delivery-option-price">
                            FREE Shipping
                        </div>
                    </div>
                </div>
                <div class="delivery-option">
                    <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingproduct.id}">
                    <div>
                        <div class="delivery-option-date">
                            Wednesday, June 15
                        </div>
                        <div class="delivery-option-price">
                            $4.99 - Shipping
                        </div>
                    </div>
                </div>
                <div class="delivery-option">
                    <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingproduct.id}">
                    <div>
                        <div class="delivery-option-date">
                            Monday, June 13
                        </div>
                        <div class="delivery-option-price">
                            $9.99 - Shipping
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
});


document.querySelector('.js-order-summary').innerHTML=cartsummaryhtml;

// console.log(cartsummaryhtml);

document.querySelectorAll('.js-delete-link').forEach((link)=>{
    link.addEventListener('click',()=>{
        //   console.log('delete');
        const productId=link.dataset.productId;
        removecart(productId);
        const container=document.querySelector
            (`.js-cart-item-container-${productId}`);
        container.remove();

        updatecartquantity();
        // // console.log(productId);
        // // console.log(container);   
        // // console.log(productId);
        // // console.log(cart);
    });
});

function updatecartquantity(){
    // let cartQuantity=0;
    // cart.forEach((cartItem)=>{
    //     cartQuantity+=cartItem.quantity;
    // });
    const cartQuantity=calculateCartQuantity();

    document.querySelector('.js-return-to-home-link')
        .innerHTML=`${cartQuantity} items`;
}

updatecartquantity();

document.querySelectorAll('.js-update-link')
  .forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
    //   console.log(productId);
    const container=document.querySelector
        (`.js-cart-item-container-${productId}`);
        container.classList.add('is-editing-quantity');
    });
  });


  document.querySelectorAll('.js-save-link')
  .forEach((link) => {
    link.addEventListener('click', () => {
        // console.log('save clicked');
      const productId = link.dataset.productId;

    //   const container = document.querySelector(
    //     `.js-cart-item-container-${productId}`
    //   );
    //   container.classList.remove('is-editing-quantity');
      const quantityInput = document.querySelector(
        `.js-quantity-input-${productId}`
      );
      const newQuantity = Number(quantityInput.value);
      if (newQuantity < 0 || newQuantity >= 1000) {
        alert('Quantity must be at least 0 and less than 1000');
        return;
      }

      updateQuantity(productId,newQuantity);

      const container = document.querySelector(
        `.js-cart-item-container-${productId}`
      );
      container.classList.remove('is-editing-quantity');
 
      const quantityLabel = document.querySelector(
        `.js-quantity-label-${productId}`
      );
      quantityLabel.innerHTML = newQuantity;

      updatecartquantity();
    });
  });
  