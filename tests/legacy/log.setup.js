import{test as setup, expect} from '@playwright/test'


setup("authendication",async({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.locator('input[name="username"]').fill('Admin');
await page.locator('input[name="password"]').fill('admin123');
await page.locator('button[type="submit"]').click();
//await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
await expect(page.locator('//h6[text()="Dashboard"]')).toBeVisible()   

const  storagePath = ".auth/user.json"
await page.context().storageState({path: storagePath})

})