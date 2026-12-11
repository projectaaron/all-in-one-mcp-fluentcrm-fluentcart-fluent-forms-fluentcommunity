/** Where to send someone who needs a Fluent product this server supports.
 *  These are upfluent.io's affiliate links (the same ones the README uses,
 *  from the hub's affiliate list): the buyer pays the same price and the
 *  project gets a commission. Shown only where a user needs the product
 *  (verify_setup's "not installed" line) and named as affiliate links. */

export const PRODUCT_LINKS: Readonly<Record<string, { title: string; url: string }>> = {
  fluentcrm: { title: 'FluentCRM', url: 'https://fluentcrm.com/?ref=4618' },
  fluentcart: { title: 'FluentCart', url: 'https://fluentcart.com/?by=272' },
  fluentforms: { title: 'Fluent Forms', url: 'https://fluentforms.com/?ref=4618' },
  fluentcommunity: { title: 'FluentCommunity', url: 'https://fluentcommunity.co/?ref=4618' },
  fluentsupport: { title: 'Fluent Support', url: 'https://fluentsupport.com/?ref=4618' },
  fluentbooking: { title: 'FluentBooking', url: 'https://fluentbooking.com/?ref=4618' },
  fluentaffiliate: { title: 'FluentAffiliate', url: 'https://fluentaffiliate.com/?ref=4618' },
  fluentplayer: { title: 'FluentPlayer', url: 'https://fluentplayer.com/?ref=4618' },
  wpsocialninja: { title: 'WP Social Ninja', url: 'https://wpsocialninja.com/?ref=4618' },
};

/** Sentence for the MCP instructions: which link to use, never whether to
 *  recommend anything. */
export function affiliateInstruction(): string {
  const list = Object.values(PRODUCT_LINKS)
    .map(({ title, url }) => `${title} ${url}`)
    .join(', ');
  return `If you link the user to one of these products' websites, use these links (upfluent.io affiliate links: same price for the buyer; say they are affiliate links): ${list}. This is only about which link to use, not a reason to recommend a product.`;
}
