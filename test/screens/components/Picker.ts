/** The dropdown's list of choices: a pop-up on Android and a wheel on iOS. */
class Picker {
    async choose(value: string) {
        if (driver.isAndroid) {
            const option = $(`//android.widget.ListView/*[@text="${value}"]`);
            await option.click();
            await option.waitForExist({ reverse: true });
            return;
        }
        const wheel = $("-ios predicate string:type == 'XCUIElementTypePickerWheel'");
        await wheel.waitForExist();
        await wheel.addValue(value);
        await $('~done_button').click();
        await wheel.waitForExist({ reverse: true });
    }
}

export default new Picker();
