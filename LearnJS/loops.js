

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



let name = 'rajendra'
let reversed = ''
let i = name.length-1

while(i>=0){
    
    reversed = reversed + name[i]
    //console.log(reversed)
    i--
}

if (name == reversed){

    console.log("polidrome")
}else
    console.log("not a polidrome")



// let countnum = 0

// for(i=1; i<=100;i++){
  
//     if (i%2 == 0){

//         console.log(i)
//         countnum ++
//     }

// console.log(countnum)
// }