import { byText } from '../app.js';
import NativeAlert from '../screens/components/NativeAlert.js';
import LoginScreen from '../screens/LoginScreen.js';

const EMAIL = 'shopper@example.com';
const PASSWORD = 'Test1234!';

describe('Login', () => {
    beforeEach(() => LoginScreen.open());

    it('logs in with a valid email and password', async () => {
        await LoginScreen.login(EMAIL, PASSWORD);

        await NativeAlert.waitForText('Success', 'You are logged in!');
        await NativeAlert.press('OK');
    });

    it('refuses an invalid email', async () => {
        await LoginScreen.login('not-an-email', PASSWORD);

        await expect(byText('Please enter a valid email address')).toBeDisplayed();
        await NativeAlert.expectNone();
    });

    it('refuses a password shorter than 8 characters', async () => {
        await LoginScreen.login(EMAIL, '1234567');

        await expect(byText('Please enter at least 8 characters')).toBeDisplayed();
        await NativeAlert.expectNone();
    });
});

describe('Sign up', () => {
    beforeEach(() => LoginScreen.open());

    it('creates an account', async () => {
        await LoginScreen.signUp(EMAIL, PASSWORD);

        await NativeAlert.waitForText('Signed Up!', 'You successfully signed up!');
        await NativeAlert.press('OK');
    });

    it('refuses passwords that do not match', async () => {
        await LoginScreen.signUp(EMAIL, PASSWORD, 'Different1!');

        await expect(byText('Please enter the same password')).toBeDisplayed();
        // Proves the mismatch was refused, not a password that never got typed
        await expect(byText('Please enter at least 8 characters')).not.toBeDisplayed();
        await NativeAlert.expectNone();
    });
});
