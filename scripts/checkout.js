import {removecart,calculateCartQuantity,
    updateQuantity, updateDeliveryOption} from '../data/cart.js';
import { products } from '../data/products.js';
import { formatcurrency } from './utils/money.js';
import { savetostorage } from '../data/cart.js';
// import { updateQuantity } from '../data/cart.js';
// import { removecart } from '../data/cart.js';
import { deliveryoptions } from '../data/deliveryoptions.js'; 
import { cart } from '../data/cart.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
// const cart=getcart();


const today=dayjs();
const deliverydate=today.add(7,'days');
console.log(deliverydate.format('dddd, MMMM D'));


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

    const deliveryoptionid=Number(cartItem.deliveryoptionid);

    let deliveryoption;
    deliveryoptions.forEach((option)=>{
        if (option.id===deliveryoptionid){
            deliveryoption=option;
        }
    });

    const today=dayjs();
        const deliverydate=today.add(deliveryoption.deliverydays,'days'); 
        const datestring=deliverydate.format(
            'dddd, MMMM D'
        );

    cartsummaryhtml+=`
    <div class="cart-item-container 
        js-cart-item-container-${matchingproduct.id}">
        <div class="delivery-date">
            Delivery date: ${datestring}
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
                ${deliveryoptionshtml(matchingproduct,cartItem)}           
            </div>
        </div>
    </div>
    `;
});

function deliveryoptionshtml(matchingproduct,cartItem){
    let html='';
    deliveryoptions.forEach((deliveryoption)=>{
        const today=dayjs();
        const deliverydate=today.add(
            deliveryoption.deliverydays,
            'days'
        ); 
        const datestring=deliverydate.format(
            'dddd, MMMM D'
        );
        const pricestring=deliveryoption.priceCents
        ===0
        ? 'FREE'
        : `$${formatcurrency(deliveryoption.
            priceCents)} -`;

        const ischecked=deliveryoption.id ===
        Number(cartItem.deliveryoptionid);
        html += `
        <div class="delivery-option js-delivery-option"
            data-product-id="${matchingproduct.id}"
            data-delivery-option-id="${deliveryoption.id}">
            <input type="radio"
            ${ischecked?'checked':''}
            class="delivery-option-input"
            name="delivery-option-${matchingproduct.id}">
            <div>
                <div class="delivery-option-date">
                    ${datestring}
                </div>
                <div class="delivery-option-price">
                    ${pricestring} Shipping
                </div>
            </div>
        </div>
       ` 
    })
    return html;
}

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

  document.querySelectorAll('.js-delivery-option')
    .forEach((element)=>{
        element.addEventListener('click',()=>{
            const {productId,deliveryoptionid}=element.dataset;
            updateDeliveryOption(productId, deliveryoptionid)
        });
    });





  