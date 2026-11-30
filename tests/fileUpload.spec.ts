import {test, expect} from '@playwright/test';
import path from 'node:path';

test('should successfully upload a file', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload');
    const filePath=path.resolve('test-assets/sample.txt');
});
