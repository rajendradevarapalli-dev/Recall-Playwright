import {test, expect} from '@playwright/test'


  
test(`Datadriven test by using objects`, async ({page}) =>{

await page.goto ('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.locator('//input[@placeholder="Username"]').fill('Admin')
await page.locator('//input[@placeholder="Password"]').fill('admin123')
await page.locator('//button[@type="submit"]').click()
await expect(page.locator('//a[@class="oxd-main-menu-item"]').first()).toBeVisible()
const menuitems = await page.locator('//a[@class="oxd-main-menu-item"]').allTextContents()
//await page.waitForTimeout(5000)

console.log(menuitems)


})