/** The system pop-up, which is built differently on each platform. */
class NativeAlert {
    private get box() {
        return $(driver.isAndroid
            ? '//*[@resource-id="com.wdiodemoapp:id/alert_title" or @resource-id="android:id/alertTitle"]'
            : "-ios predicate string:type == 'XCUIElementTypeAlert'");
    }

    async waitForText(...expected: string[]) {
        await this.box.waitForExist();
        for (const text of expected) {
            const line = $(driver.isAndroid
                ? `android=new UiSelector().text("${text}")`
                : `-ios class chain:**/XCUIElementTypeAlert/**/XCUIElementTypeStaticText[\`label == "${text}"\`]`);
            await expect(line).toBeExisting();
        }
    }

    async press(button: string) {
        // Android shows its alert buttons in capitals
        await $(driver.isAndroid
            ? `//android.widget.Button[@text="${button}" or @text="${button.toUpperCase()}"]`
            : `-ios class chain:**/XCUIElementTypeAlert/**/XCUIElementTypeButton[\`label == "${button}"\`]`).click();
        await this.box.waitForExist({ reverse: true });
    }

    async expectNone() {
        // Longer than the 1.5 seconds the app waits before it shows a result
        await driver.pause(2_500);
        await expect(this.box).not.toBeExisting();
    }
}

export default new NativeAlert();
