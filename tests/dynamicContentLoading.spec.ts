
import test, {expect} from "@playwright/test";

test('dynamically loads content', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
    const startButton=page.getByRole('button', {name:"Start"});
    await startButton.click();
    await expect(page.getByRole('heading', {name:"Hello World!"})).toBeVisible({timeout:10000});
});