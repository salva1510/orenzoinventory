# Orenzo Inventory Pro — Enterprise Upgrade

## Safety-first rollout

The enterprise upgrade is delivered in stages. Existing product records and quantities remain the source of truth until each module is verified.

### Phase 0 — Database foundation (required once)
1. Open Supabase Dashboard → SQL Editor.
2. Create a new query.
3. Paste and run the complete contents of `supabase/enterprise-upgrade.sql`.
4. Confirm the query completes successfully before enabling database-backed enterprise modules.

The migration is additive. It creates movement history, suppliers, warehouses, warehouse balances, expiry batches, sales records, backup snapshots, and staff membership tables. It adds nullable purchase-cost and selling-price fields to existing products. It does not delete, rewrite, or increment/decrement product stock.

### Planned module sequence
1. Stock movement audit trail and reconciliation.
2. Backup and restore with preview and confirmation.
3. Executive dashboard and sales/profit reporting.
4. Barcode scanning and label printing.
5. Expiry batches and FEFO.
6. Supplier and purchase-order workflows.
7. Multiple warehouse stock and transfers.
8. Staff roles and permissions.
9. Mobile/offline queue and conflict-safe cloud sync.

### Important limitations
- Historical movement records cannot be reconstructed reliably from current on-hand balances. The audit trail starts from the time the feature is enabled.
- Sales/profit reports require purchase cost and selling price to be entered; existing products are not assigned guessed prices.
- Warehouse balances must be initialized deliberately from a verified stock count; current product quantities will not be copied automatically.
- Staff roles require explicit invitation/authorization; the existing single-account access policy is not silently widened.
- Backups are not considered verified until a restore preview and test restore have been completed.

Never paste Supabase service-role keys into the app or browser.
