import {test} from '@playwright/test';
import {general} from "../lib/General";

test.describe("Regression Test Suite",() => {

test ("TC001_Login &Logout" , async ( {page} ) => {
//Test steps
      const obj = new general(page);
      await obj.openApplication();
      await obj.login();
      await obj.logout();

});
    
test("TC002_Addemployee" , async ({page}) => {

    const obj = new general(page);
    await obj.openApplication();
    await obj.waitStatement();
    await obj.login();
    await obj.waitStatement();
    await obj.addNewEmployee();
    await obj.waitStatement();
    await obj.logout();
});


});