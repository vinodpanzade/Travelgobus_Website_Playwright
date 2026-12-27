import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, Browser } from "@playwright/test";

setDefaultTimeout(100000);

let browser: Browser;

Before(async function () {
    browser = await chromium.launch({
        headless: false,
        slowMo: 500
    });

    this.browser = browser;
    this.page = await browser.newPage();
});

After(async function () {
    await browser.close();
});

