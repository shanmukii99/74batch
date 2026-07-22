//To provide test data & objects/elements related to whole application
import {Page} from "@playwright/test";

export class global{
    constructor(public page: Page){
        console.log("Constructor executed");
    }
 
//***************TestData ***************** */   
public url        :    string = "https://sureshitacademy.in/hrms/login.php";
public username   :    string =  "sureshit" ;
public password   :    string = "sureshit";
public emplastname   :    string = "frooty";
public empfirstname  :    string = "hyd" ;

//**************Objects/Elements************
public textbox_loginame : string = "//input[@name='txtUserName']";
public textbox_password : string = "//input[@name ='txtPassword']";
public button_login  : string ="//input[@name = 'Submit']";
public link_logout : string = "//a[text()='Logout']";
public empInfo_frame : string = "//iframe[@id='rightMenu']";
public button_add : string = "//input[@value='Add']";
public textbox_lastname : string = "//input[@id='txtEmpLastName']";
public textbox_firstname : string = "//input [@id='txtEmpFirstName']";
public button_save : string = "//input[@value='Save']";


}


