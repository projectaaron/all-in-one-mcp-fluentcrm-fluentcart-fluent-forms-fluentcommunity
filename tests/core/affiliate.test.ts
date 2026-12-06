/** Affiliate links: one per product, used where a product is missing, and
 *  named as affiliate links in the instructions. */
import { describe, expect, it } from 'vitest';
import { PRODUCT_LINKS, affiliateInstruction } from '../../src/core/affiliate.js';
import { PRODUCTS } from '../../src/products/index.js';

describe('affiliate links', () => {
  it('has a link for every product, with the title the server uses', () => {
    for (const p of PRODUCTS) {
      expect(PRODUCT_LINKS[p.key], p.key).toBeDefined();
      expect(PRODUCT_LINKS[p.key].title).toBe(p.title);
    }
    expect(Object.keys(PRODUCT_LINKS).sort()).toEqual(PRODUCTS.map((p) => p.key).sort());
  });

  it('every link is a plain https link to the product site with its reference', () => {
    for (const { url } of Object.values(PRODUCT_LINKS)) {
      expect(url).toMatch(/^https:\/\/[a-z]+\.(com|co)\/\?(ref=4618|by=272)$/);
    }
    expect(PRODUCT_LINKS.fluentcart.url).toBe('https://fluentcart.com/?by=272');
  });

  it('the instruction lists every link, says they are affiliate links, and does not ask for recommendations', () => {
    const text = affiliateInstruction();
    for (const { title, url } of Object.values(PRODUCT_LINKS)) expect(text).toContain(`${title} ${url}`);
    expect(text).toContain('affiliate links');
    expect(text).toContain('not a reason to recommend a product');
  });
});
