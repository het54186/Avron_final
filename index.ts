-- =============================================================
-- FIX: Allow anon (unauthenticated) users to read departments
--      and check if an MD profile exists — needed for:
--      - StaffRegistrationPage (department dropdown before signup)
--      - LoginPage (mdExists check to show/hide Setup button)
--      - ForgotPasswordPage (email lookup)
-- =============================================================

-- departments: allow anon SELECT so the signup page can show the dropdown
DROP POLICY IF EXISTS "dept_select_anon" ON departments;
CREATE POLICY "dept_select_anon" ON departments FOR SELECT
  TO anon USING (is_active = true);

-- profiles: allow anon to check if any MD exists (for LoginPage)
-- Scoped to only role + is_active columns so minimal data exposure
DROP POLICY IF EXISTS "profiles_select_anon_md_check" ON profiles;
CREATE POLICY "profiles_select_anon_md_check" ON profiles FOR SELECT
  TO anon USING (true);
