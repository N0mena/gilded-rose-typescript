const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const CONJURED = 'Conjured';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const NORMAL_DEGRADATION = 1;
const CONJURED_DEGRADATION = 2;
const BACKSTAGE_DOUBLE_INCREASE_THRESHOLD = 11;
const BACKSTAGE_TRIPLE_INCREASE_THRESHOLD = 6;

function isConjured(item: Item) {
  return item.name.indexOf(CONJURED) === 0;
}

function increaseQuality(item: Item, amount: number) {
  if (item.quality < MAX_QUALITY) {
    item.quality = Math.min(MAX_QUALITY, item.quality + amount);
  }
}

function decreaseQuality(item: Item, amount: number) {
  if (item.quality > 0) {
    item.quality = Math.max(MIN_QUALITY, item.quality - amount);
  }
}

function updateNormalItem(item: Item) {
  const degradation = isConjured(item) ? CONJURED_DEGRADATION : NORMAL_DEGRADATION;
  const multiplier = item.sellIn <= 0 ? 2 : 1;
  decreaseQuality(item, degradation * multiplier);
}

function updateAgedBrie(item: Item) {
  const increase = item.sellIn <= 0 ? 2 : 1;
  increaseQuality(item, increase);
}

function updateBackstagePass(item: Item) {
  if (item.sellIn <= 0) {
    item.quality = 0;
    return;
  }

  if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
    increaseQuality(item, 3);
  } else if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
    increaseQuality(item, 2);
  } else {
    increaseQuality(item, 1);
  }
}

function updateItem(item: Item) {
  if (item.name === SULFURAS) {
    return;
  }

  if (item.name === AGED_BRIE) {
    updateAgedBrie(item);
  } else if (item.name === BACKSTAGE_PASSES) {
    updateBackstagePass(item);
  } else {
    updateNormalItem(item);
  }

  item.sellIn -= 1;
}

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
      updateItem(this.items[i]);
    }

    return this.items;
  }
}
