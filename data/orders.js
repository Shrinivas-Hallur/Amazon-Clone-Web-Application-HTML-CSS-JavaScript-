// let orders = JSON.parse(localStorage.getItem('orders')) || [];

// export function addOrder(order) {
//     orders.unshift(order);
//     localStorage.setItem('orders', JSON.stringify(orders));
// }

// // export function getOrders() {
// //     return orders;
// // }

let orders = JSON.parse(localStorage.getItem('orders'));

if (!orders) {
    orders = [];
}

export function addOrder(order) {
    orders.unshift(order);
    localStorage.setItem('orders', JSON.stringify(orders));
}

export function getOrders() {
    return orders;
}
