import { Item } from './item';
import {
  BACKSTAGE_DOUBLE_INCREASE_THRESHOLD,
  BACKSTAGE_TRIPLE_INCREASE_THRESHOLD,
  ItemUpdater,
} from './item-updater';

export class BackstagePassUpdater extends ItemUpdater {
  protected updateQuality(item: Item) {
    if (item.sellIn <= 0) {
      item.quality = 0;
      return;
    }

    if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
      this.increaseQuality(item, 3);
    } else if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
      this.increaseQuality(item, 2);
    } else {
      this.increaseQuality(item, 1);
    }
  }
}
