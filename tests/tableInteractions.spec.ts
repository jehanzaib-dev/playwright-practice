import {test, expect} from '@playwright/test';

test('intraction with tables', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/tables?utm_source=chatgpt.com');
    const table1=page.locator('#table1');
    await expect(table1).toBeVisible();
    const rows=table1.getByRole('row');
    await expect(rows).toHaveCount(5);
    const doeRow=table1.getByRole('row').filter({hasText:'Doe'});
    await expect(doeRow).toHaveCount(1);
    await expect(doeRow).toHaveText('Doe');
    await expect(doeRow).toHaveText('http://www.jdoe.com');
});
