
//OOPS are 4 types 
//1. Encapsulation- Binding the data b/w two methods with in the class

// class employeedetails{

//       empdetails(empname,empplace,empid){
      
//        this.employeeName = empname
//        this.employeeplace = empplace
//        this.employeeid = empid
//       // here data in intializing 
//       }
//       printempdetails(){
//         console.log(this.employeeName,this.employeeplace,this.employeeid)
//         // here data getting 
//      }
      
// }

// const emp1 = new employeedetails

// emp1.empdetails("rajendra","tiruvuvu","12344")

// console.log(emp1.employeeName)




//2.Inheritance - connection b/w two or more classes
/*



class A{
    m1(){
        console.log ("this is method 1")
    }
     m2(){
        console.log ("this is method 2")
    }
     m3(){
        console.log ("this is method 3")
    }
     m4(){
        console.log ("this is method 4")
    }
}

class B extends A {

    x= 20;
    y = 30

    m4(){
        console.log("this is method 4")
    }
     m5(){
        console.log("this is method 5")
    }
     m6(){
        console.log("this is method 6")
    }
    
}

class C extends B{
    m7(){
        console.log("this is m7")
    }
}



const result = new C()

result.m1()
result.m6()
result.m7()
console.log(result.x)

------------------------------------------------------------*/


//3.Polymorphism  --- It is same like Inheriterns if we've same methods inside the class
//we can retrive the data by which obj we created//

/*
class A{

    m1(){
        console.log("this is method 1 class A")
    }
    m2(){
        console.log("this is method 2 ")
    }
}

class B extends A {
    m1(){
      console.log("this is method 1 class B")
    }
}


const obj = new B() //here whatever obj we create those values can retrive

obj.m1()

-----------------------------------------------------*/


//4.prototyping - This is just connection b/w one class and variables or methods outside of the class 


class A {
   
    x= 10
    y= 20
    m1(){

        console.log("this is method 1")
    }
}
  

A.prototype.z = 50;

A.prototype.m2 = function(name){
    console.log("this is method 2",name)
}



const obj = new A()

console.log(obj.z)
obj.m2("rajendra")




