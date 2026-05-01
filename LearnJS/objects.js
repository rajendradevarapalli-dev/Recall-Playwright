
/*
let student = {

firstname: 'rajendra',
lastname: 'd',
native: 'ganugapadu', 
otherdetails: { qulification: 'b.tech', branch:'civil'}

}


student.otherdetails['religeon'] = 'hindu'
delete student.lastname

console.log(student)


--------------------------------------------------------------*/

let employee = {

    fname: 'rajendra',
    lname: 'd',
    native: 'tiruvuru',
}


for(let emp in employee){
    
    console.log(employee[emp])
}