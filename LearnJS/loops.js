

// for(i=10; i>=1; i--){

const { count } = require("node:console")
const { reverse } = require("node:dns")

// console.log(i)

// }


// let polidrom = 'rajendra'

//reversepoly = polidrom.split("").reverse().join("")

// if (polidrom == reversepoly){

//     console.log("Given word is polidrom")
// }else


// console.log("Given word is not a polidrom")



let name1 = 'rajendra'
let reversed = ''
let i = name1.length-1

while(i>=0){
    
    reversed = reversed + name1[i]
    //console.log(reversed)
    i--
}

if (name1 == reversed){

    console.log("polidrome")
}else
    console.log("not a polidrome")

   // ----------------------------------------------------------------

const name = 'malayalam'
let revName = ''


for(let i=name.length-1;i>=0;i--){

    revName = revName + name[i]
    
} 

if (name == revName){
    console.log('This is a Polidrome')
    
}else 
console.log('This is not a Polidrome')


// let countnum = 0

// for(i=1; i<=100;i++){
  
//     if (i%2 == 0){

//         console.log(i)
//         countnum ++
//     }

// console.log(countnum)
// }




class a {

   add(num1,num2){
    console.log(num1+num2)
   }
   substract(){
    console.log(num1-num2)
   }
   divide(num1,num2){
    console.log(num1/num2)
   }
}


const calculator = new a()

calculator.add(2,3)
calculator.divide(4,2)