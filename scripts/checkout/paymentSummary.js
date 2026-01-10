// import {cart} from '../../data/cart.js';
import { cart } from '../../data/cart-class.js';
import { getProduct, products } from '../../data/products.js';
import { getDeliveryOption } from '../../data/deliveryoptions.js';
import { formatcurrency } from '../utils/money.js';

export function renderPaymentSummary(){
    console.log('payment');
    
    let productPriceCents=0;
    let shippingPriceCents=0;

    // cart.forEach((cartItem)=>{
        cart.cartItems.forEach((cartItem)=>{
        const product=getProduct(cartItem.productId);
        productPriceCents+=product.priceCents*cartItem.quantity;

        const deliveryOption=getDeliveryOption(cartItem.deliveryOptionId);
        shippingPriceCents+=deliveryOption.priceCents

    });
    console.log(productPriceCents);
    console.log(shippingPriceCents);

    const totalBeforeTaxCents=productPriceCents+shippingPriceCents;
    console.log(totalBeforeTaxCents);

    const taxCents=totalBeforeTaxCents*0.1;
    console.log(taxCents);

    const totalCents=totalBeforeTaxCents+taxCents;
    console.log(totalCents);

    let cartQuantity=0;
    cart.cartItems.forEach((cartItem)=>{
        cartQuantity+=cartItem.quantity;
    });

    const paymentSummaryHTML=`
        <div class="payment-summary-title">
            Order Summary
        </div>

        <div class="payment-summary-row">
            <div>Items (${cartQuantity}):</div>
            <div class="payment-summary-money">
                $${formatcurrency(productPriceCents)}
            </div>
        </div>

        <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money js-payment-summary-money">
                $${formatcurrency(shippingPriceCents)}
            </div>
        </div>

        <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">
                $${formatcurrency(totalBeforeTaxCents)}
            </div>
        </div>

        <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">
                $${formatcurrency(taxCents)}
            </div>
        </div>

        <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money js-payment-summary-total">
                $${formatcurrency(totalCents)}
            </div>
        </div>

        <button class="place-order-button button-primary">
        Place your order
        </button>
    `;

    document.querySelector('.js-payment-summary')
        .innerHTML=paymentSummaryHTML;
}


