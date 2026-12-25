import Picker from './components/Picker.js';
import Screen from './Screen.js';

class FormsScreen extends Screen {
    constructor() {
        super('Forms', '~Forms-screen');
    }

    get typedText() {
        return $('~input-text-result');
    }

    get switchLabel() {
        return $('~switch-text');
    }

    async type(text: string) {
        const input = $('~text-input');
        // Key presses are lost while the keyboard is still sliding in
        await input.click();
        await driver.waitUntil(() => driver.isKeyboardShown(), { timeoutMsg: 'The keyboard did not open' });
        await input.setValue(text);
    }

    async tapSwitch() {
        await $('~switch').click();
    }

    async isSwitchOn() {
        const toggle = $('~switch');
        return driver.isAndroid
            ? (await toggle.getAttribute('checked')) === 'true'
            : (await toggle.getAttribute('value')) === '1';
    }

    async chooseOption(option: string) {
        await $(driver.isAndroid ? '~Dropdown' : '~dropdown-chevron').click();
        await Picker.choose(option);
    }

    get chosenOption() {
        return $(driver.isAndroid
            ? '//*[@content-desc="Dropdown"]//android.widget.EditText'
            : '-ios class chain:**/*[`name == "Dropdown"`]/**/*[`name == "text_input"`]');
    }

    async tapButton(name: 'Active' | 'Inactive') {
        const button = $(`~button-${name}`);
        await this.scrollTo(button);
        await button.click();
    }
}

export default new FormsScreen();
