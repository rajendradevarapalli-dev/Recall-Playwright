
import{expect} from '@playwright/test'

export class addEmployeePage {

    constructor(page) {
        this.page = page
        this.pimMenu = page.locator('(//li[@class="oxd-main-menu-item-wrapper"])[2]');
        this.addEmployeeLink = page.locator('//li[contains(.,"List")]')
        this.addEmpBtn  = page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary"]')
        this.firstNameInput = page.locator('//input[@name="firstName"]')
        this.lastNameInput = page.locator('//input[@name="lastName"]')
        this.saveBtn = page.locator('//button[@type="submit"]');
        this.personalDetailsPage = page.getByRole('heading', { name: 'Personal Details' })
        this.mandatoryErrorMsg = page.locator('(//span[text()="Required"])[1]')

    }
    async navigateToAddEmployee() {

        await this.pimMenu.click();
        await this.addEmployeeLink.click();
    }

    async addEmployeeDetails(firstname,lastname){

        await this.addEmpBtn.click()
        await this.firstNameInput.fill(firstname)
        await this.lastNameInput.fill(lastname)
        await this.saveBtn.click()
    }
    
    async addempSuccess(){

        await expect(this.personalDetailsPage).toBeVisible()
    }

    async verifyMandtoryDetails(){
        await this.addEmpBtn.click()
        await this.saveBtn.click()
        await expect(this.mandatoryErrorMsg).toBeVisible()

    }

}