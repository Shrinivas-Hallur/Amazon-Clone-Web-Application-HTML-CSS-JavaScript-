// import {removecart,calculateCartQuantity,
//     updateQuantity, updateDeliveryOption} from '../cart.js';
// import { products } from '../products.js';
// import { formatcurrency } from './utils/money.js';
// import { savetostorage } from '../data/cart.js';
// // import { updateQuantity } from '../data/cart.js';
// // import { removecart } from '../data/cart.js';
// import { deliveryoptions } from '../deliveryoptions.js'; 
// import { cart } from '../cart.js';


// import { cart, removecart, calculateCartQuantity,
    // updateQuantity, updateDeliveryOption} from '../../data/cart.js';
import {cart} from '../../data/cart-class.js'
import { products, getProduct} from '../../data/products.js';
import {formatcurrency} from '../utils/money.js';
// import { savetostorage } from '../../data/cart.js';
import {deliveryoptions, getDeliveryOption, calculateDeliveryDate} from '../../data/deliveryoptions.js';
import { renderPaymentSummary } from './paymentSummary.js';
import { renderCheckoutHeader } from './checkoutHeader.js';
// import isSatSun from './exercise.js';

import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
// const cart=getcart();

//exercise
// const today=dayjs();
// console.log(today);
// const deliverydate=today.add(1,'Month');
// console.log(deliverydate.format('MMMM, dddd'));
// const before=today.subtract(1, 'Month');
// console.log(before.format('MMMM, dddd'))
// console.log(before.format('dddd'))

// let date=dayjs();

// console.log(date.format('dddd'));
// console.log(isSatSun(date));
// date=dayjs().add(2,'day');
// console.log(date.format('dddd'))
// console.log(isSatSun(date));
// date=dayjs().add(3,'day');
// console.log(date.format('dddd'))
// console.log(isSatSun(date));



export function renderOrderSummary(){
    let cartsummaryhtml='';

    // cart.forEach((cartItem)=>{
        cart.cartItems.forEach((cartItem)=>{
        // cartItem.deliveryOptionId = Number(cartItem.deliveryOptionId); 

        const productId=cartItem.productId;

        const matchingproduct=getProduct(productId);
 
        // console.log(matchingproduct);

        const deliveryOptionId=cartItem.deliveryOptionId;

        const deliveryoption=getDeliveryOption(deliveryOptionId);
      
        // const today=dayjs();
        //     // console.log('deliveryOptionId from cartItem:', cartItem.deliveryOptionId);
        //     // console.log('Matching deliveryoption:', deliveryoption);

        //     const deliverydate=today.add(deliveryoption.deliverydays,'days'); 
        //     const datestring=deliverydate.format(
        //         'dddd, MMMM D'
        //     );
        const datestring=calculateDeliveryDate(deliveryoption);

        cartsummaryhtml+=`
        <div class="cart-item-container 
            js-cart-item-container
            js-cart-item-container-${matchingproduct.id}">
            <div class="delivery-date">
                Delivery date: ${datestring}
            </div>

            <div class="cart-item-details-grid">
                <img class="product-image"
                src="${matchingproduct.image}">

                <div class="cart-item-details">
                    <div class="product-name js-product-name-${matchingproduct.id}">
                        ${matchingproduct.name}
                    </div>
                    <div class="product-price js-product-price-${matchingproduct.id}">
                        ${matchingproduct.getPrice()}
                    </div>
                    <div class="product-quantity 
                        js-product-quantity-${matchingproduct.id}">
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
                        <span class="delete-quantity-link link-primary js-delete-link
                            js-delete-link-${matchingproduct.id}"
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
            // const today=dayjs();
            // const deliverydate=today.add(
            //     deliveryoption.deliverydays,
            //     'days'
            // ); 
            // const datestring=deliverydate.format(
            //     'dddd, MMMM D'
            // );
            const datestring = calculateDeliveryDate(deliveryoption);
            const pricestring=deliveryoption.priceCents
            ===0
            ? 'FREE'
            : `$${formatcurrency(deliveryoption.
                priceCents)} -`;

            const ischecked=deliveryoption.id ===
            cartItem.deliveryOptionId;
            html += `
            <label class="delivery-option js-delivery-option
            js-delivery-option-${matchingproduct.id}-${deliveryoption.id}"
                data-product-id="${matchingproduct.id}"
                data-delivery-option-id="${deliveryoption.id}">
                <input type="radio"
                ${ischecked?'checked':''}
                class="delivery-option-input
                js-delivery-option-input-${matchingproduct.id}-${deliveryoption.id}"
                name="delivery-option-${matchingproduct.id}">
                <div>
                    <div class="delivery-option-date">
                        ${datestring}
                    </div>
                    <div class="delivery-option-price">
                        ${pricestring} Shipping
                    </div>
                </div>
            </label>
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
            // removecart(productId);
            cart.removecart(productId);
            // const container=document.querySelector
            //     (`.js-cart-item-container-${productId}`);
            // container.remove();

            // updatecartquantity();
            renderCheckoutHeader();
            renderOrderSummary();
            renderPaymentSummary();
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
        const cartQuantity=cart.calculateCartQuantity();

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

        cart.updateQuantity(productId,newQuantity);

        const container = document.querySelector(
            `.js-cart-item-container-${productId}`
        );
        container.classList.remove('is-editing-quantity');
    
        // const quantityLabel = document.querySelector(
        //     `.js-quantity-label-${productId}`
        // );
        // quantityLabel.innerHTML = newQuantity;

        // updatecartquantity();
        });
    });

    document.querySelectorAll('.js-delivery-option')
        .forEach((element)=>{
            element.addEventListener('click',()=>{
                // console.log('Clicked delivery option');
                // const {productId,deliveryptionid}=element.dataset;
                const productId = element.dataset.productId;
                const deliveryOptionId = element.dataset.deliveryOptionId;

                // console.log('productId:', productId, 'deliveryOptionId:', deliveryOptionId);
                // updateDeliveryOption(productId, Number(deliveryOptionId));
                cart.updateDeliveryOption(productId,Number(deliveryOptionId));
                renderOrderSummary();
                renderPaymentSummary();
            });
        });

}

// renderOrderSummary();





  