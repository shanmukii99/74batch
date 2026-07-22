//To provide all re-usable functions or methods related to whole application
import {global} from "./Global"

export class general extends global {
    //user defined methods
    async openApplication(){
        await this.page.goto(this.url);
        console.log("App opened");


    }

    async login(){
        await this.page.locator(this.textbox_loginame).fill(this.username);
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.locator(this.button_login).click();
        console.log("Login completed");

    }
    
    async addNewEmployee() {
        const frame = this.page.frameLocator(this.empInfo_frame);
        await frame.locator(this.button_add).click();
        await frame.locator(this.textbox_lastname).fill(this.emplastname);
        await frame.locator(this.textbox_firstname).fill(this.empfirstname);
        await frame.locator(this.button_save).click();
        console.log("First name & Last name added successfully");

    }

    async waitStatement(){
    await this.page.waitForTimeout(3000); // Wait for 3 seconds
}

    async logout(){
        await this.page.locator(this.link_logout).click();
        console.log("Logout completed");

    }
}