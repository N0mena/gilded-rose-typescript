import { expect } from 'chai';
import { Item, GildedRose } from '@/gilded-rose';

const characterizationCases = [
  { description: 'degrades a normal item before its sell-by date', name: 'foo', sellIn: 10, quality: 20, expectedSellIn: 9, expectedQuality: 19 },
  { description: 'degrades a normal item twice when its sell-by date is reached', name: 'foo', sellIn: 0, quality: 10, expectedSellIn: -1, expectedQuality: 8 },
  { description: 'degrades an already expired normal item twice', name: 'foo', sellIn: -1, quality: 20, expectedSellIn: -2, expectedQuality: 18 },
  { description: 'never lets a normal item quality go below 0', name: 'foo', sellIn: 5, quality: 0, expectedSellIn: 4, expectedQuality: 0 },
  { description: 'never lets an expired normal item quality go below 0', name: 'foo', sellIn: -1, quality: 1, expectedSellIn: -2, expectedQuality: 0 },
  { description: 'increases Aged Brie quality before its sell-by date', name: 'Aged Brie', sellIn: 2, quality: 0, expectedSellIn: 1, expectedQuality: 1 },
  { description: 'increases Aged Brie quality twice after its sell-by date', name: 'Aged Brie', sellIn: 0, quality: 0, expectedSellIn: -1, expectedQuality: 2 },
  { description: 'caps Aged Brie quality at 50', name: 'Aged Brie', sellIn: 5, quality: 50, expectedSellIn: 4, expectedQuality: 50 },
  { description: 'caps Aged Brie quality at 50 after its sell-by date', name: 'Aged Brie', sellIn: 0, quality: 49, expectedSellIn: -1, expectedQuality: 50 },
  { description: 'never changes Sulfuras sell-by date or quality', name: 'Sulfuras, Hand of Ragnaros', sellIn: 0, quality: 80, expectedSellIn: 0, expectedQuality: 80 },
  { description: 'never changes an already expired Sulfuras', name: 'Sulfuras, Hand of Ragnaros', sellIn: -1, quality: 80, expectedSellIn: -1, expectedQuality: 80 },
  { description: 'increases Backstage passes quality by 1 when more than 10 days remain', name: 'Backstage passes to a TAFKAL80ETC concert', sellIn: 15, quality: 20, expectedSellIn: 14, expectedQuality: 21 },
  { description: 'increases Backstage passes quality by 1 at exactly 11 days', name: 'Backstage passes to a TAFKAL80ETC concert', sellIn: 11, quality: 20, expectedSellIn: 10, expectedQuality: 21 },
  { description: 'increases Backstage passes quality by 2 at exactly 10 days', name: 'Backstage passes to a TAFKAL80ETC concert', sellIn: 10, quality: 20, expectedSellIn: 9, expectedQuality: 22 },
  { description: 'increases Backstage passes quality by 2 at exactly 6 days', name: 'Backstage passes to a TAFKAL80ETC concert', sellIn: 6, quality: 20, expectedSellIn: 5, expectedQuality: 22 },
  { description: 'increases Backstage passes quality by 3 at exactly 5 days', name: 'Backstage passes to a TAFKAL80ETC concert', sellIn: 5, quality: 20, expectedSellIn: 4, expectedQuality: 23 },
  { description: 'increases Backstage passes quality by 3 the day before the concert', name: 'Backstage passes to a TAFKAL80ETC concert', sellIn: 1, quality: 20, expectedSellIn: 0, expectedQuality: 23 },
  { description: 'drops Backstage passes quality to 0 after the concert', name: 'Backstage passes to a TAFKAL80ETC concert', sellIn: 0, quality: 20, expectedSellIn: -1, expectedQuality: 0 },
  { description: 'drops an already expired Backstage passes quality to 0', name: 'Backstage passes to a TAFKAL80ETC concert', sellIn: -1, quality: 30, expectedSellIn: -2, expectedQuality: 0 },
  { description: 'caps Backstage passes quality at 50 when gaining 3', name: 'Backstage passes to a TAFKAL80ETC concert', sellIn: 5, quality: 49, expectedSellIn: 4, expectedQuality: 50 },
  { description: 'caps Backstage passes quality at 50 when gaining 2', name: 'Backstage passes to a TAFKAL80ETC concert', sellIn: 10, quality: 48, expectedSellIn: 9, expectedQuality: 50 },
  { description: 'degrades a Conjured item by 2 before its sell-by date', name: 'Conjured Mana Cake', sellIn: 3, quality: 6, expectedSellIn: 2, expectedQuality: 4 },
  { description: 'never lets a Conjured item quality go below 0', name: 'Conjured Mana Cake', sellIn: 3, quality: 1, expectedSellIn: 2, expectedQuality: 0 },
  { description: 'degrades a Conjured item by 4 when its sell-by date is reached', name: 'Conjured Mana Cake', sellIn: 0, quality: 6, expectedSellIn: -1, expectedQuality: 2 },
  { description: 'never lets an expired Conjured item quality go below 0', name: 'Conjured Mana Cake', sellIn: -1, quality: 1, expectedSellIn: -2, expectedQuality: 0 },
];

describe('Gilded Rose characterization', () => {
  characterizationCases.forEach(({
    description,
    name,
    sellIn,
    quality,
    expectedSellIn,
    expectedQuality,
  }) => {
    it(description, () => {
      const gildedRose = new GildedRose([new Item(name, sellIn, quality)]);
      const items = gildedRose.updateQuality();

      expect(items[0].name).to.equal(name);
      expect(items[0].sellIn).to.equal(expectedSellIn);
      expect(items[0].quality).to.equal(expectedQuality);
    });
  });

  it('updates every item and returns the same items array', () => {
    const items = [
      new Item('foo', 1, 1),
      new Item('Aged Brie', 1, 1),
    ];
    const gildedRose = new GildedRose(items);

    const updated = gildedRose.updateQuality();

    expect(updated).to.equal(items);
    expect(updated[0].sellIn).to.equal(0);
    expect(updated[0].quality).to.equal(0);
    expect(updated[1].sellIn).to.equal(0);
    expect(updated[1].quality).to.equal(2);
  });
});
