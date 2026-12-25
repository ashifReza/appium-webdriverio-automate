import { relaunchApp } from '../app.js';
import TabBar, { type Tab } from './components/TabBar.js';

/** What every screen can do: open from its tab, and scroll to something on it. */
export default abstract class Screen {
    protected constructor(private readonly tab: Tab, private readonly id: string) {}

    get container() {
        return $(this.id);
    }

    /** Starts from a freshly opened app, so no test depends on another. */
    async open() {
        await relaunchApp();
        await TabBar.open(this.tab);
        await this.container.waitForDisplayed();
    }

    protected async scrollTo(element: ChainablePromiseElement) {
        await element.scrollIntoView({ scrollableElement: await this.container, maxScrolls: 5 });
    }

    protected async hideKeyboard() {
        if (!(await driver.isKeyboardShown())) return;
        if (driver.isAndroid) {
            await driver.hideKeyboard();
        } else {
            // The screen closes the keyboard when an empty part of it is tapped
            await this.container.click();
        }
    }
}
