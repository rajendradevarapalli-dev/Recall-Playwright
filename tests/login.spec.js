    import{test,expect}from '@playwright/test'
import { loginPage } from '../pages/loginpage.po'
import data from '../testdata/logindata.json'

test.describe('Verify login functionality',() =>{
    test('Log in with valid username and valid password',async({page})=>{
          const login = new loginPage(page)
          await login.launchURL()
          await login.verifyLogo()
          await login.loginWithCreds(process.env.APP_USERNAME,process.env.APP_PASSWORD)
          await login.loginSuccess()
    })
    test('Log in with invalid username and valid password',async ({page})=>{
         const login = new loginPage(page)
        await login.launchURL()
        await login.verifyLogo()
        await login.loginWithCreds(process.env.APP_USERNAME,data.wrongpassword)
        await login.loginFailure()
    })
    test('Log in with valid username and invalid password',async({page})=>{    
         const login = new loginPage(page)
        await login.launchURL()
        await login.verifyLogo()
        await login.loginWithCreds(process.env.APP_USERNAME,data.wrongpassword)
        await login.loginFailure()
    })

    test('Log in with invalid username and invalid password',async({page})=>{       
         const login = new loginPage(page)
        await login.launchURL()
        await login.verifyLogo()
        await login.loginWithCreds(process.env.APP_USERNAME,data.wrongpassword)
        await login.loginFailure()
    })

})