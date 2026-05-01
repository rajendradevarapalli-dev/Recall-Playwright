import{test,expect} from '@playwright/test'
import { KeyObject } from 'node:crypto'


test('Working with string from dom',async ({page})=>{


await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

const usernametext = await page.locator('(//p[@class="oxd-text oxd-text--p"])[1]').textContent()
const username = usernametext.split(" ")[2]

const Passwordtext = await page.locator('(//p[@class="oxd-text oxd-text--p"])[2]').textContent()
const password = Passwordtext.split(" ")[2]
console.log(username)
console.log(password)

})