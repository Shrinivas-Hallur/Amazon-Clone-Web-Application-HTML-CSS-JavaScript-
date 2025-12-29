import { formatcurrency } from "../scripts/utils/money.js";

console.log('Test suite: FormatCurrency')
console.log('converts centents to dollars')
if(formatcurrency(2095)==='20.95'){
    console.log('Passed');
}else{
    console.log('Fialed');
}

console.log('works with zero')
if(formatcurrency(0)==='0.00'){
    console.log('passed');
}else{
    console.log('failed');
}

console.log('roundup to nearest cent')
if(formatcurrency(2000.5)==='20.01'){
    console.log('paased')
}else{
    console.log('failed');
}

console.log('roundup to nearest cent')
if(formatcurrency(2000.4)==='20.00'){
    console.log('paased')
}else{
    console.log('failed');
}

console.log('negative value test')
if(formatcurrency(-500)==='-5.00'){
    console.log('passed')
}else{
    console.log('failed')
}

