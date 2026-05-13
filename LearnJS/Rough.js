
/* Reverse a Number
let num = 12345

let revNum = 0

while(num > 0){
   
    let digit =  num % 10
    revNum = revNum + digit
    num = Math.floor(num/10)

}
console.log(revNum)

--------------------------------------------*/


let sentence = 'I love JS and JS is easy and JS is powerfull'

let word = 'JS'

let count = sentence.split('JS').length-1


console.log(count)