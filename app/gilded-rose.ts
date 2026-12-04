const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const CONJURED = 'Conjured';
const MAX_QUALITY = 50;
const MIN_QUALITY = 0;

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      const name = item.name;
      const isAgedBrie = name === AGED_BRIE;
      const isBackstagePass = name === BACKSTAGE_PASSES;
      const isSulfuras = name === SULFURAS;
      const isConjured = name.indexOf(CONJURED) === 0;

      if (!isAgedBrie && !isBackstagePass) {
        if (item.quality > 0) {
          if (!isSulfuras) {
            item.quality = item.quality - 1
            if (isConjured && item.quality > 0) {
              item.quality = item.quality - 1
            }
          }
        }
      } else {
        if (item.quality < 50) {
          item.quality = item.quality + 1
          if (isBackstagePass) {
            if (item.sellIn < 11) {
              if (item.quality < 50) {
                item.quality = item.quality + 1
              }
            }
            if (item.sellIn < 6) {
              if (item.quality < 50) {
                item.quality = item.quality + 1
              }
            }
          }
        }
      }
      if (!isSulfuras) {
        item.sellIn = item.sellIn - 1;
      }
      if (item.sellIn < MIN_QUALITY) {
        if (!isAgedBrie) {
          if (!isBackstagePass) {
            if (item.quality > 0) {
              if (!isSulfuras) {
                item.quality = item.quality - 1
                if (isConjured && item.quality > 0) {
                  item.quality = item.quality - 1
                }
              }
            }
          } else {
            item.quality = item.quality - item.quality
          }
        } else {
          if (item.quality < MAX_QUALITY) {
            item.quality = item.quality + 1
          }
        }
      }
    }

    return this.items;
  }
}
