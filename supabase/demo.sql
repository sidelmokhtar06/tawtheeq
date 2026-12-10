-- =====================================================================
-- DEMO QUERIES for your table (run in Supabase > SQL Editor)
-- Replace TWQ-XXXX with a real locked code from your app.
-- =====================================================================

-- 1. "Even I, the creator, can't change a locked deal."
--    Expected: ERROR  TAWTHEEQ: deal TWQ-XXXX is LOCKED and immutable.
update public.deals set title = 'modifié' where short_code = 'TWQ-XXXX';

-- 2. "Nothing is ever deleted."
--    Expected: ERROR  TAWTHEEQ: deals are never deleted (TWQ-XXXX).
delete from public.deals where short_code = 'TWQ-XXXX';

-- 3. "Anyone can check that history wasn't rewritten."
--    Expected: {"ok": true, "checked": N, "head": "<64 hex>"}
--    Post the "head" value in the event WhatsApp group at the start:
--    after that, even you can't secretly rewrite old rows.
select public.verify_chain();

-- 4. Numbers for the laptop screen.
select public.get_stats();
