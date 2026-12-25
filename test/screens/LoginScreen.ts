import Screen from './Screen.js';

class LoginScreen extends Screen {
    constructor() {
        super('Login', '~Login-screen');
    }

    async login(email: string, password: string) {
        await $('~input-email').setValue(email);
        await $('~input-password').setValue(password);
        await this.submit($('~button-LOGIN'));
    }

    async signUp(email: string, password: string, repeatPassword = password) {
        await $('~button-sign-up-container').click();
        await $('~input-email').setValue(email);
        await $('~input-password').setValue(password);
        await $('~input-repeat-password').setValue(repeatPassword);
        await this.submit($('~button-SIGN UP'));
    }

    private async submit(button: ChainablePromiseElement) {
        await this.hideKeyboard();
        await this.scrollTo(button);
        await button.click();
    }
}

export default new LoginScreen();
