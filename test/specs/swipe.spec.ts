import SwipeScreen from '../screens/SwipeScreen.js';

describe('Swipe', () => {
    beforeEach(() => SwipeScreen.open());

    it('moves through the cards and back', async () => {
        await SwipeScreen.waitForCard(0);

        await SwipeScreen.swipeCards('left');
        await SwipeScreen.waitForCard(1);

        await SwipeScreen.swipeCards('left');
        await SwipeScreen.waitForCard(2);

        await SwipeScreen.swipeCards('right');
        await SwipeScreen.waitForCard(1);
    });

    it('finds the logo hidden below the cards', async () => {
        await expect(SwipeScreen.hiddenLogo).not.toBeDisplayed();

        await SwipeScreen.findHiddenLogo();

        await expect(SwipeScreen.hiddenLogo).toBeDisplayed();
    });
});
