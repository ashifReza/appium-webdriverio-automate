import SwipeScreen from '../screens/SwipeScreen.js';

describe('Swipe', () => {
    beforeEach(() => SwipeScreen.open());

    it('moves through the cards and back', async () => {
        await SwipeScreen.waitForCard(0);

        await SwipeScreen.swipeToCard(1, 'left');
        await SwipeScreen.swipeToCard(2, 'left');
        await SwipeScreen.swipeToCard(1, 'right');
    });

    it('finds the logo hidden below the cards', async () => {
        await expect(SwipeScreen.hiddenLogo).not.toBeDisplayed();

        await SwipeScreen.findHiddenLogo();

        await expect(SwipeScreen.hiddenLogo).toBeDisplayed();
    });
});
