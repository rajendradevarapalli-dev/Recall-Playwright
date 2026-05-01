import {test, expect} from '@playwright/test'


const employees =[

    {emp : { fname : 'Bill', Lname: 'Gates'}},
    {emp : { fname: 'Elon', Lname: 'Musk'}},
    {emp : { fname: 'Abdul', Lname: 'Kalam'}}
]

employees.forEach(employee => {
  
test(`Datadriven test by using objects - ${employee.emp.fname}`, async ({page}) =>{

await page.goto ('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.locator('//input[@placeholder="Username"]').fill('Admin')
await page.locator('//input[@placeholder="Password"]').fill('admin123')
await page.locator('//button[@type="submit"]').click()
await page.locator('(//a[@class="oxd-main-menu-item"])[2]').click()
await page.locator('//a[text()="Add Employee"]').click()
await page.locator('//input[@placeholder="First Name"]').fill(employee.emp.fname)
await page.locator('//input[@placeholder="Last Name"]').fill(employee.emp.Lname)
await page.locator('//button[@type="submit"]').click()





})

})