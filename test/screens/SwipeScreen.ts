import Screen from './Screen.js';

class SwipeScreen extends Screen {
    constructor() {
        super('Swipe', '~Swipe-screen');
    }

    get hiddenLogo() {
        return $('~WebdriverIO logo');
    }

    async findHiddenLogo() {
        await this.hiddenLogo.scrollIntoView({
            scrollableElement: await this.container,
            maxScrolls: 5,
            percent: 0.9,
        });
    }

    async swipeCards(direction: 'left' | 'right') {
        await driver.swipe({ direction, scrollableElement: await this.byTestId('Carousel'), percent: 0.8 });
    }

    /** Waits until the card, counted from 0, has settled at the start of the carousel. */
    async waitForCard(index: number) {
        const card = this.byTestId(`__CAROUSEL_ITEM_${index}__`);
        await driver.waitUntil(async () => {
            if (!(await card.isExisting())) return false;
            const [cardX, carouselX] = [await card.getLocation('x'), await this.byTestId('Carousel').getLocation('x')];
            return Math.abs(cardX - carouselX) < 5;
        }, { timeoutMsg: `Card ${index} did not become the current card` });
    }

    private byTestId(id: string) {
        return $(driver.isAndroid ? `//*[@resource-id="${id}"]` : `~${id}`);
    }
}

export default new SwipeScreen();
