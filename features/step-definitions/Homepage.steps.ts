import {Home_Page} from "../../pages/Home_Page";

import {Given,When,Then} from "@cucumber/cucumber"

let homepage:Home_Page;

Given("I am visiting on website",async function(){
    homepage= new Home_Page(this.page);
     await homepage.visit();
    //  await homepage.navbar();
    // await homepage.searchbox();
    await homepage.routeguide();
})