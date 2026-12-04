import { Item } from './item';
import { ItemUpdater, NORMAL_DEGRADATION } from './item-updater';

export class NormalItemUpdater extends ItemUpdater {
  protected updateQuality(item: Item) {
    const multiplier = item.sellIn <= 0 ? 2 : 1;
    this.decreaseQuality(item, this.degradation() * multiplier);
  }

  protected degradation() {
    return NORMAL_DEGRADATION;
  }
}
