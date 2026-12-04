import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { ConjuredItemUpdater } from './conjured-item-updater';
import { Item } from './item';
import { AGED_BRIE, BACKSTAGE_PASSES, CONJURED, SULFURAS } from './item-names';
import { ItemUpdater } from './item-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

export class ItemUpdaterFactory {
  static create(item: Item): ItemUpdater {
    if (item.name === AGED_BRIE) {
      return new AgedBrieUpdater();
    }

    if (item.name === BACKSTAGE_PASSES) {
      return new BackstagePassUpdater();
    }

    if (item.name === SULFURAS) {
      return new SulfurasUpdater();
    }

    if (item.name.indexOf(CONJURED) === 0) {
      return new ConjuredItemUpdater();
    }

    return new NormalItemUpdater();
  }
}
