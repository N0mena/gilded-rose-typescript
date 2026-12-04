import { Item } from './item';

export const MIN_QUALITY = 0;
export const MAX_QUALITY = 50;
export const NORMAL_DEGRADATION = 1;
export const CONJURED_DEGRADATION = 2;
export const BACKSTAGE_DOUBLE_INCREASE_THRESHOLD = 11;
export const BACKSTAGE_TRIPLE_INCREASE_THRESHOLD = 6;

export abstract class ItemUpdater {
  update(item: Item) {
    this.updateQuality(item);
    item.sellIn -= 1;
  }

  protected abstract updateQuality(item: Item): void;

  protected increaseQuality(item: Item, amount: number) {
    if (item.quality < MAX_QUALITY) {
      item.quality = Math.min(MAX_QUALITY, item.quality + amount);
    }
  }

  protected decreaseQuality(item: Item, amount: number) {
    if (item.quality > 0) {
      item.quality = Math.max(MIN_QUALITY, item.quality - amount);
    }
  }
}
