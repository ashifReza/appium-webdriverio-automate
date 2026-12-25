import TabBar from './screens/components/TabBar.js';

/** Closes and reopens the demo app, which clears everything typed into it. */
export async function relaunchApp() {
    const app = driver.isAndroid ? { appId: 'com.wdiodemoapp' } : { bundleId: 'org.wdiodemoapp' };
    await driver.execute('mobile: terminateApp', app);
    await driver.execute('mobile: activateApp', app);
    await TabBar.waitUntilReady();
}

/** Finds an element by the exact text a person sees. */
export function byText(text: string) {
    return $(driver.isAndroid
        ? `android=new UiSelector().text("${text}")`
        : `-ios predicate string:type == 'XCUIElementTypeStaticText' AND label == "${text}"`);
}
