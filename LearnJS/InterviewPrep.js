/*---------------------------------------------------------------------

//1.Can a JavaScript object hold a function as a property? Explain with an example.

const person = {

    name: 'Rajendra',
    age: 35,
    greet: function(){
      console.log("Hello Hi "+this.name,"your age is "+person.age)
    }

}

//person.greet()
console.log(person.name)


---------------------------------------------------------------------*/


/*2.What are anonymous functions in JavaScript? Define their syntax and implementation.

//if the function has name then it is not an anonymous function
function rajendra(){
    return ("Hi hello world")
}

const helloMsg = rajendra()

console.log(helloMsg)

//if any fuction has name then it is called ananymous function
const greet = function(name){
   return "Hi Hello this"+name
}


console.log(greet("rajendra"))

---------------------------------------------------------------*/


