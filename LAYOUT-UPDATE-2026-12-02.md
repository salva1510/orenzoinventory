# Orenzo Inventory Pro — Layout Update (2026-12-02)

## Included
- Responsive top action area that wraps cleanly on desktop, tablet, and mobile.
- Better spacing and readable line-height for product tables, filters, and sales history.
- Improved small-screen filter layout and product table horizontal scrolling.
- More consistent focus-visible accessibility for keyboard navigation.
- Updated asset query versions and service-worker cache name so installed PWAs can receive the layout update.

## Data and feature safety
- No product records, quantities, categories, or identifiers were edited.
- No Supabase schema or database migration was changed.
- Existing sales, stock movement, barcode, expiry/FEFO, procurement, and backup logic was left unchanged.
- The original 380 seeded product/unit records remain in app.js.

## Validation
- `node --check app.js` passed.
- HTML ID check found no duplicate IDs.
