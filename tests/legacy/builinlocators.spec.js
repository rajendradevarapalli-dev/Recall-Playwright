

import {test,expect} from '@playwright/test'


test('Script by using built in locators',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.getByRole('textbox',{name:'username'}).fill('Admin');
await page.getByRole('textbox',{name: 'password'}).fill("admin123");
await page.getByRole('button',{name:'Login'}).click()
await expect(page.getByRole('heading',{name: "Dashboard"})).toBeVisible()
await page.getByRole('link',{name:'PIM'}).click()
await page.getByRole('link',{name: 'Employee List'}).click()
await page.getByRole('link',{name: 'Add'}).click()
await page.getByRole('textbox',{name : 'First Name'}).fill('Rajendra');
await page.getByRole('textbox',{name : 'Last Name'}).fill('Devarapalli' + Date.now());
await page.getByRole('textbox',{name : 'Employee Id'}).fill('EMP' + Date.now());
await page.getByRole('button',{name: 'Save'}).click()
await expect(page).toHaveURL(/viewPersonalDetails/);

})