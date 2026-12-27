import {Routes_Page} from "../../pages/Routes_Page";

import {Given,When,Then} from "@cucumber/cucumber";

let routespage:Routes_Page;

Given("check all the cards working fine", async function(){
     routespage= new Routes_Page(this.page);
     await routespage.visit();
     await routespage.cards();
})
