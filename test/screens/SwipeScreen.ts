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
        const carousel = await this.byTestId('Carousel').getElement();
        if (driver.isAndroid) {
            // The carousel often ignores driver.swipe() on Android, but follows Android's own swipe
            await driver.execute('mobile: swipeGesture', { elementId: carousel.elementId, direction, percent: 0.8 });
        } else {
            await driver.swipe({ direction, scrollableElement: carousel, percent: 0.8 });
        }
    }

    /** Waits until the card, counted from 0, has settled at the start of the carousel. */
    async waitForCard(index: number) {
        const card = this.byTestId(`__CAROUSEL_ITEM_${index}__`);
        const carousel = this.byTestId('Carousel');
        // The card must stay put for a second, so the next swipe starts from a still carousel
        let checksInPlace = 0;
        await driver.waitUntil(async () => {
            const inPlace = await card.isExisting()
                && Math.abs(await card.getLocation('x') - await carousel.getLocation('x')) < 5;
            checksInPlace = inPlace ? checksInPlace + 1 : 0;
            return checksInPlace >= 3;
        }, { interval: 500, timeoutMsg: `Card ${index} did not become the current card` });
    }

    private byTestId(id: string) {
        return $(driver.isAndroid ? `//*[@resource-id="${id}"]` : `~${id}`);
    }
}

export default new SwipeScreen();
