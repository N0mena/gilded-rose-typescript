import { Item } from './item';
import { ItemUpdaterFactory } from './item-updater-factory';
import { ItemValidator } from './item-validator';

export { Item } from './item';

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    if (!Array.isArray(items)) {
      throw new TypeError('Items must be an array');
    }

    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      ItemValidator.validate(item);
      ItemUpdaterFactory.create(item).update(item);
    }

    return this.items;
  }
}
