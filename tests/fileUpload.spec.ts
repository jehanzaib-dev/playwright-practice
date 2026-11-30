import {test, expect} from '@playwright/test';
import path from 'node:path';

test('should successfully upload a file', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload');
    const filePath=path.resolve('test-assets/sample.txt');
    const fileInput=page.locator('#file-upload');
    await expect(fileInput).toBeVisible();
    await fileInput.setInputFiles(filePath);
    await page.getByRole('button', {name:'Upload'}).click();
    await expect(page.getByRole('heading', {name:'File Uploaded!'})).toBeVisible();
    await expect(page.getByText('sample.txt')).toBeVisible();

});
test('should show error message on empty upload', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload');
    const fileInput=page.locator('#file-upload');
    await expect(fileInput).toBeVisible();
    await fileInput.setInputFiles([]);
    await page.getByRole('button', {name:'Upload'}).click();
    await expect(page.getByRole('heading', {name:'Internal Server Error'})).toBeVisible();
    await expect(page.getByText('No file was chosen. Please choose a file to upload.')).toBeVisible();

});
