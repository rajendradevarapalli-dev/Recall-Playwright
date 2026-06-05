//1.Reverse a string


/*--------------------methode 1
name = 'rajendra'

revname = name.split('').reverse().join('')

console.log(revname)


----------------------------------------------------*/
/* Method 2 

let name = 'rajendra'
let revName =''

for(let i = name.length-1; i>=0;i--){
    revName = revName + name[i] 
    
}

console.log(revName)

--------------------------------------------*/
/*
//2. Find Duplicate Characters
let word = "automation"

let count = {}

for (let char of word.toLowerCase()){
   
    count[char] = (count[char] || 0)+1

}
console.log(count)


---------------------------------------------*//*

//4. Fibonacci Series


function fibnocci(n){
let a = 0;
let b = 1

for(let i = 0;i<n;i++){

   
    console.log(a)
    let temp = a
    a=b
    b=temp + b

}

}
fibnocci(10)



---------------------------------------------------*//*

//Find Largest Number in Array

numbers = [10,28,8,12,16]

largestNum = numbers[0]


for(let i=1;i< numbers.length;i++){
   
    if (numbers[i]> largestNum){

        largestNum = numbers[i]
    }
}

console.log(largestNum)


-----------------------------------------------------------*//*
//Remove Duplicates from Array
let arr = [1,2,3,4,1,5,3]
let result = []

for(let num of arr){
    if(!result.includes(num)){
        result.push(num)
    }
}

console.log(result)


------------------------------------------------------------*//*
//. Sort Array Without sort()
arr = [2,5,4,7,8,3,4]

for(i=0;i<arr.length;i++){
   
    for(j=0;j<arr.length-1;j++){

        if(arr[j]> arr[j+1]){
        
            let temp = arr[j]
            arr[j] = arr[j+1]
            arr[j+1] = temp


        }
    }
}

console.log(arr)


----------------------------------------------------*//*


//Missing number

arr = [1,2,3,5]


for(i=1;i<=5;i++){
    if(!arr.includes(i)){

        console.log(i)
    }
}


----------------------------------------------------------*//*

//Merged arrays and remove duplicates

arr1 = [1,2,3]
arr2 = [3,4,5]

merged = []


for(let num of arr1){
    merged.push(num)
}

for(let num of arr2){
    merged.push(num)
}


result = []
for(let num of merged){
    if (!result.includes(num))
        result.push(num)
}

console.log(result)

------------------------------------------------------------------*//*

//Flatten Nested Array


arr = [1,2,[3,4],[5,6],7]
result = []


// let result = arr.flat()

// console.log(result)

for(let items of arr){

    if(Array.isArray(items)){
       for(let num of items){
        result.push(num)
       }
    }
    else 
    result.push(items)
}

console.log(result)

------------------------------------------------------*//*

//Explain Closures()

function bankAccount(){
   let balance =1000

    return {
        deposit(amount){
            balance += amount
            console.log(balance)
        },
        withdrawl(amount){
            balance -= amount
            console.log(balance)
        }
    }
    }




const getbalance = bankAccount()

getbalance.deposit(100)
getbalance.withdrawl(300)


---------------------------------------------------------------*//*
//CallBack function 
//example 1
function sayHello() {
    console.log("Hello Rajendra");
}

setTimeout(sayHello, 2000);


//example  2
function greet(name) {
    console.log("Hello " + name);
}

function processUser(callback) {
    callback("Rajendra");
}

processUser(greet);



-------------------------------------------------------------*//*

//Deboucing

console.log("Start");

setTimeout(() => {
    console.log("setTimeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");


-----------------------------------------------------------*/

//map()

let  numbers = [1,2,3,4,5]

let result = numbers.map(num => num*2)

console.log(result)