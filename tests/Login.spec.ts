import {test, expect} from '@playwright/test';
import { login } from '../Pages/Login';
test.describe('Login Tests',()=>{
    test('Login with valid credentials',async({page})=>{        
        const loginPage = new login(page)
        await loginPage.gotourl()
        await loginPage.loginLink.click()
        await loginPage.loginToApp('shudenjabulo@gmail.com','Password123!')
    })
})