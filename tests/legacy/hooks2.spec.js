import {test,expect} from '@playwright/test'


test.beforeEach('Login',async ({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
await page.getByRole('textbox',{name: 'Username'}).fill('Admin');
await page.getByRole('textbox',{name: 'Password'}).fill('admin123');
await page.getByRole('button',{name: 'Login'}).click()
await expect(page.getByRole('heading',{name: 'Dashboard'})).toBeVisible();
await page.getByRole('link',{name: 'PIM'}).click();
await page.getByRole('link',{name: 'Employee List'}).click();
await page.getByRole('link',{name: 'Add'}).click();
await page.getByRole('textbox',{name: 'First Name'}).fill('Rajendra');
await page.getByRole('textbox',{name: 'Last Name'}).fill('d');

})
test.afterEach('After',async({page})=>{
await page.getByRole('button',{name: 'Save'}).click()

})


test('verify admin can add employee with jpg pic',async ({page})=>{

await page.locator('//input[@type="file"]').setInputFiles('testdata/hk.jpg')

//await expect(page.getByRole('heading',{name: 'Personal Details'})).toBeVisible()
})  



test('verify admin can add employee with png pic',async ({page})=>{

await page.locator('//input[@type="file"]').setInputFiles('testdata/yash.png')
//await expect(page.getByRole('heading',{name: 'Personal Details'})).toBeVisible()
})  



test('verify admin can add employee with gif pic',async ({page})=>{

await page.locator('//input[@type="file"]').setInputFiles('testdata/vijay gif.gif')
//await expect(page.getByRole('heading',{name: 'Personal Details'})).toBeVisible()
})  


