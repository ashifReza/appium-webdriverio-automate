import { relaunchApp } from '../app.js';
import TabBar, { type Tab } from '../screens/components/TabBar.js';

const SCREENS: [Tab, string][] = [
    ['Login', '~Login-screen'],
    ['Forms', '~Forms-screen'],
    ['Swipe', '~Swipe-screen'],
    ['Drag', '~Drag-drop-screen'],
    ['Home', '~Home-screen'],
];

describe('Navigation', () => {
    beforeEach(relaunchApp);

    it('opens on the home screen', async () => {
        await expect($('~Home-screen')).toBeDisplayed();
    });

    it('opens each screen from the tab bar', async () => {
        for (const [tab, screen] of SCREENS) {
            await TabBar.open(tab);
            await expect($(screen)).toBeDisplayed();
        }
    });
});
