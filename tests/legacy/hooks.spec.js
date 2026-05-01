import { test,expect } from "@playwright/test"

test.beforeEach(()=>{
   console.log("Print before Each")
})

test.afterEach(()=>{
   console.log("Print after Each")
})
test.describe("Group 1",() =>{

test("test1",() =>{
console.log("this is testcase 1 ")
})

test.beforeAll(()=>{
   console.log("Print once before")
})
test("test2",() =>{
console.log("this is testcase 2 ")
})

test("test3",() =>{
console.log("this is testcase 3 ")
})
 
test("test4",() =>{
console.log("this is testcase 4 ")
})

})


test.describe("Group 2",() =>{

test("test5",() =>{

console.log("this is testcase 5 ")
})

test("test6",() =>{
console.log("this is testcase 6 ")
})

})
test.afterAll(()=>{
   console.log("Print once  after ")
})