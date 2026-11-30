import {test, expect} from '@playwright/test';

test('intraction with tables', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/tables?utm_source=chatgpt.com');
    const table1=page.locator('#table1');
    await expect(table1).toBeVisible();
    const rows=table1.getByRole('row');
    await expect(rows).toHaveCount(5);
    const doeRow=rows.filter({hasText:'jdoe@hotmail.com'});
    await expect(doeRow).toHaveCount(1);
    await expect(doeRow).toContainText('Doe');
    await expect(doeRow).toContainText('Jason');
    const editLink=doeRow.getByRole('link', {name:'edit'});
    await expect(editLink).toBeVisible();
});
