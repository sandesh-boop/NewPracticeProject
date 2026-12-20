import test, { expect } from "@playwright/test";

test("handling tab", async({page,context})=>{
    await page.goto("https://playwright.dev/");
    await page.locator('//a[@class="navbar__item navbar__link header-github-link"]').click();

    await page.waitForEvent('popup');
    const tab = await context.pages();
    await tab[1].waitForLoadState();
    let check = await tab[1].locator('//span[text()="Code"]').nth(1).isVisible();
    console.log(check);
    expect(await tab[1].title()).toContain("microsoftt");
    await context.close();
    
});