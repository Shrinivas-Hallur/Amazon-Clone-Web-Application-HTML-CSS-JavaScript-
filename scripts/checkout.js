import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
// import '../data/cart-oops.js';
// import '../data/cart-oop.js'
// import '../data/cart-class.js'
import '../data/car.js';
// import { loadCart } from "../data/cart.js";
import { loadCart , loadCartFetch} from "../data/cart-class.js";
import { laodProductsFetch } from "../data/products.js";
// import '../data/backend-practice.js'
// import { addOrder } from "../data/orders.js";
async function loadPage() {
    try{
        // throw 'error1';

        await laodProductsFetch();

        // const value=await new Promise((resolve,reject)=>{
        //     // throw 'error2';

        //     loadCart(()=>{
        //         // reject('error3')
        //         resolve('value3');
        //     });
        // });
        await loadCartFetch();
    //      await Promise.all([
    //   loadProductsFetch(),
    //   loadCartFetch()
    // ]);
    }catch(error){
        console.log('Unexpected error. Please try again later.');
    }
 
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
}
loadPage();


// Promise.all([
//     laodProductsFetch(),
//     new Promise(resolve => loadCart(resolve))
// ]).then(() => {
//     renderCheckoutHeader();
//     renderOrderSummary();
//     renderPaymentSummary();
// });

// Promise.all([
//     laodProductsFetch(),
//     new Promise((resolve)=>{
//         loadProducts(()=>{
//             resolve('value1');
//         });
//     }),
//     // new Promise((resolve)=>{
//     //     loadProducts(()=>{
//     //         resolve();
//     //     });
//     // })
// ]).then((values)=>{
//     console.log(values);
//     renderCheckoutHeader();
//     renderOrderSummary();
//     renderPaymentSummary();
// });

// new Promise((resolve)=>{
//     // console.log('promise');
//     // console.log('start promise');
//         loadProducts(()=>{
//         // console.log('finished loading');
//         resolve('value1');
//     });
// }).then((value)=>{
//     console.log(value);
//     // console.log('next-step');
//     // renderCheckoutHeader();
//     // renderOrderSummary();
//     // renderPaymentSummary();
//     return new Promise((resolve)=>{
//         loadCart(()=>{
//             resolve();
//         });
//     });
// }).then(()=>{
//     renderCheckoutHeader();
//     renderOrderSummary();
//     renderPaymentSummary();
// });

// loadProducts(()=>{
//     loadCart(()=>{
        // renderCheckoutHeader();
        // renderOrderSummary();
        // renderPaymentSummary();
//     });

// });

// loadProducts(()=>{
//         renderCheckoutHeader();
//         renderOrderSummary();
//         renderPaymentSummary();
// });


