import { Page, Locator, expect } from '@playwright/test'

export class Home_Page {

  //home ka page code
  readonly page: Page;
  readonly logo: Locator;
  readonly searchform: Locator;
  readonly searchbutton: Locator;
  readonly navlist: Locator;
  readonly navindex: Locator;
  readonly navhotels: Locator;
  readonly navbooking: Locator;
  readonly sbox: Locator;
  readonly swapbutton: Locator;
  readonly fromcity: Locator;
  readonly tocity: Locator;
  readonly tdate: Locator;
  readonly searchbus: Locator;
  readonly slidercheck: Locator;
  readonly routeg: Locator;


  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator("#brand");
    this.searchform = page.locator("#search-form");
    this.searchbutton = page.getByTestId("search-button");// when elem consist the data-testid
    this.navlist = page.locator(".links");
    this.navindex = page.locator("#nav-index");
    this.navhotels = page.locator("#nav-hotels");
    this.navbooking = page.locator("#nav-booking");
    this.sbox = page.locator(".search-box");
    this.swapbutton = page.getByTestId("swap-cities");
    this.fromcity = page.getByTestId("from-city");
    this.tocity = page.getByTestId("to-city")
    this.tdate = page.getByTestId("travel-date");
    this.searchbus = page.getByTestId("search-buses");
    this.slidercheck = page.locator("#banner-slides");
    this.routeg = page.locator("#route-grid");



  }

  async visit() {
    await this.page.goto('https://jstestingacademy.co.in/qa-apps/travelgo/index.html');
  }

  async routeguide() {
    expect(this.routeg).toBeVisible();

    const cardnumber = await this.routeg.locator("a").count();
    console.log(cardnumber)

    for (let i: number = 0; i < cardnumber; i++) {
      const hrefextract = await this.routeg.locator("a").nth(i).getAttribute("href");
      const url = new URL(hrefextract!, this.page.url()).href;
      expect(url).toBeTruthy();

      //  const response= await this.page.request.get(url);
      //   await expect(response.status()).toBe(200)
      const response = await this.page.request.get(url);
      await expect(response.status()).toBe(200);
      // console.log(hrefextract);
    }


  }

  async searchbox() {
    //assert all the value
    expect(this.sbox).toBeVisible();
    expect(this.fromcity).toBeVisible();
    expect(this.tocity).toBeVisible();
    expect(this.swapbutton).toBeVisible();

    //  select any route 
    //  await this.fromcity.selectOption("Chennai");
    //  await this.tocity.selectOption("Bengaluru");
    //  await this.tdate.fill("2026-12-29");
    //  await this.searchbus.click();

    //slider check

    const slidercount = await this.slidercheck.locator("div").count();
    console.log(slidercount);



    //  const size = await this.tocity.locator("option").count();
    //  for(let i:number=0;i<size;i++){
    //   const cityname= await this.tocity.locator("option").nth(i).textContent();
    //   if(cityname!=="Select city"){
    //     console.log(cityname);
    //   }

    //  }


  }
  async navbar() {

    //   await this.page.goto('https://jstestingacademy.co.in/qa-apps/travelgo/index.html');
    await expect(this.logo).toBeVisible();
    await expect(this.searchform).toBeVisible();
    await expect(this.searchbutton).toBeVisible();
    await expect(this.searchbutton).toBeEnabled();
    await expect(this.navlist).toBeVisible();
    const size = await this.navlist.locator("a").count();
    console.log(size);

    //exatraction of the nav text
    for (let i: number = 0; i < size; i++) {
      // const navtext= await this.navlist.locator("a").nth(i).textContent();
      // const navtext= await this.navlist.locator("a").nth(i).allTextContents();
      // const navtext= await this.navlist.locator("a").nth(i).innerText();
      const navtext = await this.navlist.locator("a").nth(i).allInnerTexts();
      console.log(navtext);
    }

    // validate the all href using for loop

    for (let i: number = 0; i < size; i++) {
      const link = await this.navlist.locator("a").nth(i).getAttribute("href");
      const url = new URL(link!, this.page.url()).href;
      await expect(link).toBeTruthy();

      const response = await this.page.request.get(url);
      await expect(response.status()).toBe(200)
    }


  }


  /*  */
}