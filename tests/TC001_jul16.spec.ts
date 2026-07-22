//Actual Automation scripts
import {test} from "@playwright/test";
import {general} from "../lib/General";

test ("@Smoke-TC001_Login &Logout" , async ( {page} ) => {
//Test steps
      const obj = new general(page);
      await obj.openApplication();
      await obj.login();
      await obj.logout();

});