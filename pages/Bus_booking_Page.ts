import {Page,Locator,expect} from "@playwright/test";

export class Bus_booking_Page{


   //bus booking code
    readonly page:Page;
    readonly heading:Locator;
    readonly routegrid:Locator;
    readonly article:Locator;
    readonly seatsextract:Locator;
    readonly seats:Locator;
    readonly boarding:Locator;
    readonly destiny:Locator;
    readonly continue:Locator;
    readonly name:Locator;
    readonly age:Locator;
    readonly gender:Locator;
    readonly contact:Locator;
    readonly email:Locator;
    readonly payupi:Locator;
    readonly upiid:Locator;
    readonly payandbook:Locator;
    readonly brand:Locator;
    readonly cancel:Locator;


    constructor(page:Page){

      this.page=page;
      this.heading=page.getByText("Popular routes");
      this.routegrid=page.locator("#route-grid")
      this.article=page.locator("#bus-list");
      this.seatsextract=page.locator("#lower-title")
      this.seats=page.locator('.seat.free').first();
      this.boarding=page.locator("#boarding-point")
      this.destiny=page.locator("#dropping-point")
      this.continue=page.locator("#continue-booking");
      this.name=page.locator("#pname-1");
      this.age=page.locator("#page-1")
      this.gender=page.locator("#pgender-1");
      this.contact=page.locator("#contact-mobile")
      this.email=page.locator("#contact-email");
      this.payupi=page.locator("#pay-upi");
      this.upiid=page.locator("#upi-id")
      this.payandbook=page.locator("#pay-now")
      this.brand=page.locator("#brand")
      this.cancel=page.locator("#accept-terms")

      
    }

    async booking(){
        await this.page.goto("https://jstestingacademy.co.in/qa-apps/travelgo/index.html");
        //heading
        await expect(this.heading).toBeVisible();

        const size = await this.routegrid.locator("a").count();
        console.log(size);

        for(let i:number=0;i<size;i++){

            
        //selection of first card
        await this.routegrid.locator("a").nth(i).click();

        //first bus select
        await this.article.locator("article").nth(0).locator("a").click();
        

        //seats extract
        const seattext= await this.seatsextract.textContent();
        console.log(seattext);

         await expect(this.seats).toBeEnabled();

         //seat selection
         await this.seats.click();

         //boarding point
         await this.boarding.selectOption({ index: 1 });
         await this.destiny.selectOption({ index: 1 });

         await this.continue.click();

         await this.name.fill("Vinod");
         await this.age.fill("24");

         await this.gender.selectOption("Male")

         await this.contact.fill("7972611415");
         await this.email.fill("vinod12@gmail.com");

         await this.payupi.click();

         await this.upiid.fill("vinod@okaxis");

         await this.payandbook.click();
         await this.cancel.click();

         await this.brand.click();

        }







         











       
}


}