// Product-specific review holds. Keep retailer attribution URLs in products.ts unchanged.
// Clear an individual hold only after the owner verifies the exact merchant product/SKU,
// current inventory and account-issued referral URL. These dated holds are not a live stock feed.
const unavailableNote = 'The public retailer listing checked on December 29, 2026 indicated no stock for the stored listing or intended variant. Recheck current availability and the exact model before buying.';
const picoReviewNote = 'The intended kit showed no stock and the stored listing could not be verified on December 29, 2026. Use the parts list and official documentation until the retailer listing is verified.';

export const purchaseReviewHolds: Readonly<Record<string, string>> = {
  'sunfounder-thales-pico-starter-kit': picoReviewNote,
  'sunfounder-euler-pico-ultimate-kit': picoReviewNote,
  'sunfounder-kepler-pico-w-ultimate-kit': picoReviewNote,
  'sunfounder-beginners-lab-arduino-uno-r3': 'The retailer listing and catalog model differed in the December 29, 2026 review. Confirm the exact model before buying.',
  'sunfounder-elite-explorer-arduino-uno-r4-wifi': 'The stored retailer listing indicated no stock on December 29, 2026, while another manufacturer listing differed. Confirm the exact item and availability before buying.',
  'sunfounder-3-in-1-arduino-uno-r4-minima': unavailableNote,
  'sunfounder-pidog-robot-dog-kit': 'The stored retailer listing indicated no stock on December 29, 2026, while another manufacturer listing differed. Confirm the exact item and availability before buying.',
  'sunfounder-picrawler-ai-robot-kit': unavailableNote,
  'sunfounder-universal-maker-sensor-kit': unavailableNote,
  'sunfounder-pipower-5-ups': unavailableNote,
  'sunfounder-breadvolt-power-supply': unavailableNote,
  'sunfounder-10-1-inch-raspberry-pi-touchscreen': 'Confirm the exact monitor model, screen size and Raspberry Pi compatibility. The December 29, 2026 review found that the retailer listing may describe a different model; the purchase link is temporarily withheld.',
};

export function getPurchaseReviewNote(productId: string): string | undefined {
  return purchaseReviewHolds[productId];
}
