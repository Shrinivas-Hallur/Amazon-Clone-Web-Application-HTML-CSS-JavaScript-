import { formatcurrency } from "../../scripts/utils/money.js";

describe('Test Suite: Format Currency',()=>{
    it('Converts cents into dollars',()=>{
        expect(formatcurrency(2095)).toEqual('20.95');
    });
    it('Works with zero(0)',()=>{
        expect(formatcurrency(0)).toEqual('0.00');
    });
    it('Roundup to nearest cent',()=>{
        expect(formatcurrency(2000.5)).toEqual('20.01');
    });
});


// console.log('works with zero')
// if(formatcurrency(0)==='0.00'){
//     console.log('passed');
// }else{
//     console.log('failed');
// }

// console.log('Roundup to nearest cent')
// if(formatcurrency(2000.5)==='20.01'){
//     console.log('paased')
// }else{
//     console.log('failed');
// }

// console.log('')
// if(formatcurrency(2000.4)==='20.00'){
//     console.log('paased')
// }else{
//     console.log('failed');
// }