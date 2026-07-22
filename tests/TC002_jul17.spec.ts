import {test} from "@playwright/test";
import {general} from "../lib/General";

test("@Regression-TC002_Addemployee" , async ({page}) => {

    const obj = new general(page);
    await obj.openApplication();
    await obj.waitStatement();
    await obj.login();
    await obj.waitStatement();
    await obj.addNewEmployee();
    await obj.waitStatement();
    await obj.logout();
    console.log("Executing from Github actions");
});
