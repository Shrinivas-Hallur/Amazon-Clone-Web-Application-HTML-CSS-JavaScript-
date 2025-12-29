import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';


export const deliveryoptions=[{
    id:1,
    deliverydays:7,
    priceCents:0
},
{
    id:2,
    deliverydays:3,
    priceCents:499
},
{
    id:3,
    deliverydays:1,
    priceCents:999
}
];

export function getDeliveryOption(deliveryOptionId){
        let deliveryoption;
        deliveryoptions.forEach((option)=>{
            // console.log("Comparing", option.id, "===", deliveryoptionid);

            if (option.id===deliveryOptionId){
                deliveryoption=option;
            }
        });
        return deliveryoption || deliveryoptions[0];
}

function isweekend(date){
    const dayOfWeek=date.format('dddd');
    return dayOfWeek === 'Saturday' || dayOfWeek==='Sunday';
}


export function calculateDeliveryDate(deliveryoption){
    // const today=dayjs();
    //     // console.log('deliveryOptionId from cartItem:', cartItem.deliveryOptionId);
    //     // console.log('Matching deliveryoption:', deliveryoption);
    // const deliverydate=today.add(deliveryoption.deliverydays,'days'); 
    // const datestring=deliverydate.format(
    //             'dddd, MMMM D'
    //         );
    let remainingDays=deliveryoption.deliverydays;
    let deliverydate=dayjs();

    while(remainingDays>0){
        deliverydate=deliverydate.add(1,'day');
        if(!isweekend(deliverydate)){
            remainingDays--;
        }
    }
    const datestring=deliverydate.format('dddd, MMMM D');
    return datestring;
}

export function validDeliveryOption(deliveryOptionId) {
      let found = false;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      found = true;
    }
  });

  return found;
}