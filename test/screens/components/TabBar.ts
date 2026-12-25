export type Tab = 'Home' | 'Webview' | 'Login' | 'Forms' | 'Swipe' | 'Drag';

class TabBar {
    async waitUntilReady() {
        await $('~Home').waitForDisplayed({ timeout: 60_000 });
    }

    async open(tab: Tab) {
        await $(`~${tab}`).click();
    }
}

export default new TabBar();
