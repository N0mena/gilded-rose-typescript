import { Item } from './item';
import { ItemUpdater } from './item-updater';

export class AgedBrieUpdater extends ItemUpdater {
  protected updateQuality(item: Item) {
    const increase = item.sellIn <= 0 ? 2 : 1;
    this.increaseQuality(item, increase);
  }
}
