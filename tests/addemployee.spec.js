import {test,expect} from '@playwright/test'
import { loginPage } from '../pages/loginpage.po'
import { addEmployeePage } from '../pages/addemployeepage.po'



let login;
let addemp;

test('verify user can create employee', async({page})=>{
    login = new loginPage(page)
    addemp = new addEmployeePage(page)

    await login.launchURL();
    await login.verifyLogo();
    await login.loginWithCreds(process.env.APP_USERNAME,process.env.APP_PASSWORD)
    await addemp.navigateToAddEmployee();
    await addemp.addEmployeeDetails('rajendra','D');
    await addemp.addempSuccess()
    
})


test('verifying the mandatory details',async({page})=>{

    login = new loginPage(page)
    addemp = new addEmployeePage(page)
    await login.launchURL();
    await login.verifyLogo();
    await login.loginWithCreds(process.env.APP_USERNAME,process.env.APP_PASSWORD)
    await addemp.navigateToAddEmployee();
    await addemp.verifyMandtoryDetails()

})


