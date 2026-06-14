import {Page} from '@playwright/test'
export class login{

    page:Page

    constructor(page: Page){
     this.page=page
    }
    async gotourl(){
        await this.page.goto('https://www-win-qa.woolworths.co.za/')
    }
    get loginLink(){
        return this.page.getByText('Sign In/Register',{exact:true})
    }
    get email(){
        return this.page.getByPlaceholder('Email Address')
    }
    get password(){
        return this.page.getByPlaceholder('Password')
    }   
    get loginButton(){
        return this.page.getByRole('button',{name:'Sign In'})
    }
    
    
    async loginToApp(username:string,password:string){
        await this.email.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()
    }
}