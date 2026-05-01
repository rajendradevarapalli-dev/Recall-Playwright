import {test, expect} from '@playwright/test'


let employees ={

    emp1 : { fname : 'Bill', Lname: 'Gates'},
    emp2 : { fname: 'Elon', Lname: 'Musk'},
    emp3 : { fname: 'Abdul', Lname: 'Kalam'}
}

for (let emp in employees){
  
test(`Datadriven test by using objects - ${emp}`, async ({page}) =>{

await page.goto ('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.locator('//input[@placeholder="Username"]').fill('Admin')
await page.locator('//input[@placeholder="Password"]').fill('admin123')
await page.locator('//button[@type="submit"]').click()
await page.locator('(//a[@class="oxd-main-menu-item"])[2]').click()
await page.locator('//a[text()="Add Employee"]').click()
await page.locator('//input[@placeholder="First Name"]').fill(employees[emp].fname)
await page.locator('//input[@placeholder="Last Name"]').fill(employees[emp].Lname)
await page.locator('//button[@type="submit"]').click()





})

}


