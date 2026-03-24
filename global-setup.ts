import { Browser, chromium, expect, Page } from "@playwright/test";
var browser_utility = require('./utility/browser_utility/browser_utility.js').browser_utility;
var common_functions = require('./utility/common_functions/common_functions.js').common_functions;

async function globalSetup() {
    const browser: Browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page: Page = await context.newPage();
    browser_utility.launchEnvironment(page);
    await common_functions.impersonateUser(page, "asahoo5@gmail.com", "Hello@123");
    await page.waitForTimeout(20000);
    await page.locator('//div[@class = "slds-icon-waffle"]').waitFor({ state: 'visible', timeout: 600000 });
 
    /******save the state of the browser******/
    await page.context().storageState({path: './loginAuth.json'});
    await browser.close();
}
 
export default globalSetup;