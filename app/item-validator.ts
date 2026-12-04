import { Item } from './item';

export class ItemValidator {
  static validate(item: Item) {
    if (!item) {
      throw new TypeError('Item is required');
    }

    if (typeof item.name !== 'string') {
      throw new TypeError('Item name must be a string');
    }

    if (typeof item.sellIn !== 'number' || isNaN(item.sellIn)) {
      throw new TypeError('Item sellIn must be a valid number');
    }

    if (typeof item.quality !== 'number' || isNaN(item.quality)) {
      throw new TypeError('Item quality must be a valid number');
    }
  }
}
