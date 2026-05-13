import { test, expect } from '@playwright/test'
const fs = require('fs')
const path = require('path')


test('Working with elements', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).pressSequentially('Admin', { delay: 2000 });
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await page.locator('(//span[@class="oxd-text oxd-text--span oxd-main-menu-item--name"])[1]').click();
})

//checkbox
test('Working with checkbox', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.locator('#checkBoxOption1').check()
})

//looping of multiple checkboxes
test('Working with checkboxs', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    // const checkboxs = await page.$$('//input[@type="checkbox"]')
    // await page.waitForTimeout(2000);
    // for (let checkbox of checkboxs) {

    //     await checkbox.check()
    //     await expect(checkbox).toBeChecked()
    // } 

      const checkboxes = page.locator('//input[@type="checkbox"]');

    for (let i = 0; i < await checkboxes.count(); i++) {
        await checkboxes.nth(i).check();
        await expect(checkboxes.nth(i)).toBeChecked();
    }
    // await page.waitForTimeout(2000);
    // for (let checkbox of checkboxes) {

    //     await checkbox.uncheck()
    // }
     for (let i = 0; i < await checkboxes.count(); i++) {
        await checkboxes.nth(i).uncheck();
        await expect(checkboxes.nth(i)).not.toBeChecked();
    }


})

//radio button
test('Working with radio button', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await page.locator('//select[@name="dropdown-class-example"]').selectOption('02')

})


//Drop down

test('working with Dropdown',async ({page}) =>{

await page.goto('https://register.rediff.com/register/register.php?FormName=user_details')
await page.locator('//select[contains(@name,"DOB_Day")]').selectOption('25')//by Text
await page.locator('//select[contains(@name,"DOB_Month")]').selectOption('04') //by Value
await page.locator('//select[contains(@name,"DOB_Year")]').selectOption({index:23}) //by index
})

//alrets
test('working with Alerts -simple alert',async({page})=>{
   test.slow()
   await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
   await page.locator('//button[text()="Click for JS Alert"]').click()
   page.on('dialog',async dailog =>{
    expect(dailog.message()).toBe("I am a JS Alert")
    await dailog.accept()
   })
   await page.locator('//button[text()="Click for JS Alert"]').click()

})


test('working with Alerts -confirm alert',async({page})=>{
   test.slow()
   await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
   await page.locator('//button[text()="Click for JS Alert"]').click()
   page.on('dialog',async dailog =>{
    expect(dailog.message()).toBe("I am a JS Confirm")
    await dailog.dismiss()
   })
   await page.locator('//button[text()="Click for JS Confirm"]').click()

})



test('working with Alerts -promt alert',async({page})=>{
   test.slow()
   await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
   await page.locator('//button[text()="Click for JS Alert"]').click()
   page.on('dialog',async dailog =>{
    expect(dailog.message()).toBe("I am a JS prompt")
    await dailog.accept('Rajendra')
   })
   await page.locator('//button[text()="Click for JS Prompt"]').click()

})



//Drag and drop


test('Working with Drag and Drop',async({page})=>{

     await page.goto('https://kitchen.applitools.com/ingredients/drag-and-drop')
     await page.locator('#menu-fried-chicken').dragTo(page.locator('#plate-items'))
        

})


// Tables

test('Working with Tables',async({page})=>{
   
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
    //await expect(page.locator('//table/thead/tr/th')).toHaveCount(4)
    const No_of_columns = await page.$$('//table/thead/tr/th')
    console.log("No of columns",No_of_columns.length)


})


//Download files
test('working with download files',async({page})=>{

   await page.goto('https://the-internet.herokuapp.com/download')
   
   const[dowload] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('//a[@href="download/sample.pdf"]').click()
   ])

   const fileName  = dowload.suggestedFilename('raj')
   const filePath  = 'downloads/' + fileName
   await dowload.saveAs(filePath)
   expect(fs.existsSync(filePath)).toBeTruthy()
})






