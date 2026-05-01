

import {test,expect} from '@playwright/test'

import data from '../../testdata/logindata.json'

test('verify login functionality with valid username and valid password',async({page})=>{
// test.setTimeout(50000)
await page.goto('/web/index.php/auth/login')

await page.locator('input[name="username"]').fill(data.username,{timeout:45000});
await page.locator('input[name="password"]').fill(data.password);
await page.locator('button[type="submit"]').click();
//await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
await expect(page.locator('//h6[text()="Dashboard"]')).toBeVisible()
})

test('verify login functionality with invalid username and valid password',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.locator('input[name="username"]').fill('Admgsdfsdin');
await page.locator('input[name="password"]').fill('admin123');
await page.locator('button[type="submit"]').click();
//await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
await expect(page.locator('//p[contains(.,"Invalid")]')).toBeVisible()
})


test('verify login functionality with valid username and invalid password',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.locator('input[name="username"]').fill('Admin');
await page.locator('input[name="password"]').fill('adminfhfh123');
await page.locator('button[type="submit"]').click();
//await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
await expect(page.locator('//p[contains(.,"Invalid")]')).toBeVisible()
})


test('verify login functionality with invalid username and invalid password',async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await page.locator('input[name="username"]').fill('sdgdsgsd');
await page.locator('input[name="password"]').fill('sdgsdgsdg');
await page.locator('button[type="submit"]').click();
//await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
await expect(page.locator('//p[contains(.,"Invalid")]')).toBeVisible()
})
