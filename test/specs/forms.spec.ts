import NativeAlert from '../screens/components/NativeAlert.js';
import FormsScreen from '../screens/FormsScreen.js';

describe('Forms', () => {
    beforeEach(() => FormsScreen.open());

    it('repeats the text that was typed', async () => {
        await FormsScreen.type('Hello from Appium');

        await expect(FormsScreen.typedText).toHaveText('Hello from Appium');
    });

    it('turns the switch on and off', async () => {
        expect(await FormsScreen.isSwitchOn()).toBe(false);

        await FormsScreen.tapSwitch();
        await expect(FormsScreen.switchLabel).toHaveText('Click to turn the switch OFF');
        expect(await FormsScreen.isSwitchOn()).toBe(true);

        await FormsScreen.tapSwitch();
        await expect(FormsScreen.switchLabel).toHaveText('Click to turn the switch ON');
        expect(await FormsScreen.isSwitchOn()).toBe(false);
    });

    it('shows the option chosen in the dropdown', async () => {
        for (const option of ['Appium is awesome', 'This app is awesome']) {
            await FormsScreen.chooseOption(option);
            await expect(FormsScreen.chosenOption).toHaveText(option);
        }
    });

    for (const button of ['Ask me later', 'Cancel', 'OK']) {
        it(`closes the active button's alert with "${button}"`, async () => {
            await FormsScreen.tapButton('Active');

            await NativeAlert.waitForText('This button is', 'This button is active');
            await NativeAlert.press(button);
        });
    }

    it('does nothing when the inactive button is tapped', async () => {
        await FormsScreen.tapButton('Inactive');

        await NativeAlert.expectNone();
    });
});
