import {Page,Locator,expect} from "@playwright/test";

export class Routes_Page{

  readonly page:Page;
  readonly heading:Locator;
  readonly routegrid:Locator;
  readonly buscount:Locator;
  readonly buslist:Locator;
  readonly cardfare:Locator;
  readonly brand:Locator;
  // this is page ka code


  constructor(page:Page){
    this.page=page;
    this.heading=page.getByText("Popular routes")
    this.routegrid=page.locator("#route-grid");
    this.buscount =page.locator("#bus-count");
    this.buslist=page.locator("#bus-list");
    this.cardfare=page.getByTestId("card-fare");
    this.brand=page.locator("#brand")


  }
  async visit() {
    await this.page.goto(
        "https://jstestingacademy.co.in/qa-apps/travelgo/index.html",
        { waitUntil: 'domcontentloaded' }
    );
}
  async cards(){


    await this.heading.waitFor({ state: 'visible' });
    const text=await this.heading.textContent();
    // console.log(text)

    const numberofroutes= await this.routegrid.locator("a").count();

    for(let i:number=0;i<numberofroutes;i++){

     // first card extract its number of buses and verify 
    const card1= await this.routegrid.locator("a").nth(i);

    //count of bus checking
    const numberofbus= await card1.locator("p").nth(0).textContent();
    const number = numberofbus.match(/\d+/);// regex to extract the number form string 
    console.log(Number(number?.[0])); // Number is used to convert string into number 
    console.log("------number of bus checked------")
   
    //extract the price
    const busprice= await card1.locator("p").nth(1).textContent();
    const extractprice= await busprice.match(/\d+/);
    
    console.log(Number(extractprice?.[0]));
    console.log("-------price checked-----");

    await card1.click();
    console.log("----card is clicked---")

    //comparing bus count 

     const bucounttext= await this.buscount.textContent();
     const busnumber= bucounttext.match(/\d+/);
     console.log(Number(busnumber?.[0]));
     

     await expect(Number(number?.[0])).toBe(Number(busnumber?.[0]));
     console.log("------bus count checked in text ------")


    // comparing in the number of card
    const listcount= await this.buslist.locator("article").count();
    await expect(Number(number?.[0])).toBe(listcount);
    console.log("--- number of cards -----")

    //price logic
   
    console.log("-----below are the prices of bus-----")

   for (let i: number = 0; i < listcount; i++) {

    const cardfee = await this.cardfare.nth(i).textContent();

    const number = Number(
        cardfee?.replace(/,/g, '').match(/\d+/)?.[0]
    );

    console.log(number);

    // Compare fare
    expect(number).toBeGreaterThanOrEqual(Number(extractprice?.[0]));
}
    console.log("-----all prices checked-----");


    await this.brand.click();

    }

    //new build will push
    


    

    

  }


}