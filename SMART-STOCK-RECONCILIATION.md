# Orenzo Inventory Pro — Smart Stock Reconciliation

## Included
- Physical stock count workspace for all current product records.
- Search by product name, category, or unit.
- System quantity vs. physical count with live variance preview.
- CSV count report export before applying changes.
- Confirmation gate; only records with non-zero variance are updated.
- Cloud inventory save with rollback of in-memory quantities if the cloud save fails.
- Stock adjustment audit entries written to the existing stock_movements table.

## Data protection
- No products are created or deleted by the count workflow.
- No product IDs, names, categories, costs, prices, expiry values, or reorder levels are changed.
- No database schema changes or migrations are required.
- Existing stock, sales, barcode, expiry, procurement, and backup features are retained.
- Audit history records begin at the time a reconciliation is applied; previous stock counts are not inferred.

## Usage
1. Open Stock Count & Reconciliation while signed in.
2. Enter physical counts for the items checked.
3. Export the CSV report if a review copy is needed.
4. Apply Reconciliation and confirm the number of affected products.
