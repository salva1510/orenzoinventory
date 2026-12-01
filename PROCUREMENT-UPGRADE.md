# Procurement & Warehouse Add-on

Run `supabase/procurement-upgrade.sql` in Supabase SQL Editor after the Enterprise foundation migration.
This creates purchase order and purchase order item tables with owner-scoped RLS. It does not change product rows, existing quantities, suppliers, or warehouse balances.

Procurement Center lets the signed-in account manage supplier contacts, warehouse locations, and purchase order drafts. Purchase orders do not automatically add stock. Receiving and stock posting must be a separate explicit workflow after the order has been reviewed.
