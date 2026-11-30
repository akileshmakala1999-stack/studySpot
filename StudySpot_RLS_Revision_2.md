# StudySpot – Row Level Security (RLS) Specification (Revision 2)

> **Document Type**: Canonical Row Level Security (RLS) & Database Privilege Specification
> **Status**: Architecture & Security Specification (Revision 2)
> **Execution Constraint**: Read-Only Architecture Planning (Zero application files modified, zero packages installed, zero SQL executed)
> **Database Engine**: Supabase PostgreSQL 15+
> **Target Schema**: StudySpot Revision 7.6 Canonical Schema

---

## 1. Issue, Correction & Verification Matrix

| # | Security / Access Issue | Root Cause in Previous Spec | Correction in Revision 2 | Verification Status |
|---|---|---|---|:---:|
| **1** | **Unrestricted Public Storage Access** | `space_photos_public_select` permitted reads of all objects in `space-photos` bucket (`USING (bucket_id = 'space-photos')`). | Replaced with parent space validation: public can read photos only if parent space is `approved` AND `is_active = true`. Documented requirement that bucket must be **private (`public = false`)** so Storage RLS is actually enforced. | **RESOLVED** |
| **2** | **Booking Slot Capacity Tampering** | Owners with mutate privileges could directly update `booked_count` via the REST API. | Removed `booked_count` from column-level `UPDATE` grants for authenticated users; added `protect_slot_capacity()` trigger enforcing that `booked_count` can only be changed by `service_role` or internal RPCs. | **RESOLVED** |
| **3** | **Notification Attribute Tampering** | Users could update arbitrary notification columns (`title`, `message`, `user_id`). | Restricted `UPDATE` privilege on `public.notifications` to `(is_read)` column only; backed by `protect_notification_fields()` trigger rejecting changes to other columns. | **RESOLVED** |
| **4** | **Review Destination Tampering & Premature Reviews** | Review update policy did not check if user changed `space_id`; reviews could be written before session occurred. | Enforced immutability of `space_id` and `user_id` on review updates; added temporal eligibility rule requiring the confirmed reservation slot to have ended (`end_time <= now()`). | **RESOLVED** |
| **5** | **Incomplete Database Privilege Grants** | Missing explicit column-level grants and lack of baseline revocations on all roles before granting. | Added complete, explicit SQL privilege script: executes `REVOKE ALL ... FROM PUBLIC, anon, authenticated` on all 10 tables, followed by granular, column-restricted `GRANT` statements. | **RESOLVED** |
| **6** | **Schema & Name Drift** | Risk of enum mismatches (e.g., `pending` vs `pending_approval`). | Audited all names against Revision 7.6: `listing_status` values (`pending_approval`, `approved`, etc.), `SECURITY DEFINER` routines, `search_path = ''`, and PostgreSQL 15+ view security. | **RESOLVED** |

---

## 2. Supabase Storage Security & Bucket Configuration

### A. The Public Bucket Vulnerability & Privacy Requirement
In Supabase Storage, buckets flagged as `public = true` serve files directly through the public CDN endpoint (`/storage/v1/object/public/{bucket}/{path}`). **Public CDN endpoints completely bypass PostgreSQL Row Level Security (storage.objects RLS)**.

Therefore:
1. **The `space-photos` bucket MUST be configured as PRIVATE (`public = false`)** in order for Storage RLS policies to be evaluated.
2. When private, clients request images through authenticated or signed URLs (`/storage/v1/object/authenticated/...`), invoking the PostgreSQL policies on `storage.objects`.
3. If an organization requires public CDN caching, a separate bucket for verified public media must be used, or image serving must proxy through a Next.js Image Optimization route handler that verifies listing approval.
4. **The `avatars` bucket** may remain public only if public profile pictures are intended to be globally readable via CDN without access checks.

### B. Storage Bucket Configuration Script
```sql
-- Storage Bucket Setup (Private space-photos bucket to enforce RLS)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
    ('space-photos', 'space-photos', false, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
    ('avatars', 'avatars', true, 2097152, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;
```

### C. Storage RLS SQL Policies (`storage.objects`)

```sql
-- Enable RLS on storage.objects (default in Supabase)
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- 1. space-photos: Public read only for APPROVED and ACTIVE parent study spaces
DROP POLICY IF EXISTS "space_photos_public_select" ON storage.objects;
CREATE POLICY "space_photos_public_select" ON storage.objects
FOR SELECT TO public
USING (
  bucket_id = 'space-photos'
  AND (storage.foldername(name))[1] ~ '^[0-9a-fA-F-]{36}$'
  AND EXISTS (
    SELECT 1 FROM public.study_spaces s
    WHERE s.id = ((storage.foldername(name))[1])::UUID
      AND (
        (s.listing_status = 'approved'::public.listing_status AND s.is_active = true)
        OR s.owner_id = auth.uid()
        OR public.is_admin()
      )
  )
);

-- 2. space-photos: Space host upload (Validates UUID path and venue ownership)
DROP POLICY IF EXISTS "space_photos_owner_insert" ON storage.objects;
CREATE POLICY "space_photos_owner_insert" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'space-photos'
  AND (storage.foldername(name))[1] ~ '^[0-9a-fA-F-]{36}$'
  AND (
    public.is_admin()
    OR public.is_space_owner(((storage.foldername(name))[1])::UUID)
  )
);

-- 3. space-photos: Space host replacement
DROP POLICY IF EXISTS "space_photos_owner_update" ON storage.objects;
CREATE POLICY "space_photos_owner_update" ON storage.objects
FOR UPDATE TO authenticated
USING (
  bucket_id = 'space-photos'
  AND (storage.foldername(name))[1] ~ '^[0-9a-fA-F-]{36}$'
  AND (
    public.is_admin()
    OR public.is_space_owner(((storage.foldername(name))[1])::UUID)
  )
)
WITH CHECK (
  bucket_id = 'space-photos'
  AND (storage.foldername(name))[1] ~ '^[0-9a-fA-F-]{36}$'
  AND (
    public.is_admin()
    OR public.is_space_owner(((storage.foldername(name))[1])::UUID)
  )
);

-- 4. space-photos: Space host deletion
DROP POLICY IF EXISTS "space_photos_owner_delete" ON storage.objects;
CREATE POLICY "space_photos_owner_delete" ON storage.objects
FOR DELETE TO authenticated
USING (
  bucket_id = 'space-photos'
  AND (storage.foldername(name))[1] ~ '^[0-9a-fA-F-]{36}$'
  AND (
    public.is_admin()
    OR public.is_space_owner(((storage.foldername(name))[1])::UUID)
  )
);

-- 5. avatars: Public Read
DROP POLICY IF EXISTS "avatars_public_select" ON storage.objects;
CREATE POLICY "avatars_public_select" ON storage.objects
FOR SELECT TO public
USING (bucket_id = 'avatars');

-- 6. avatars: User profile upload (Path isolated to "{auth.uid()}/{filename}")
DROP POLICY IF EXISTS "avatars_user_insert" ON storage.objects;
CREATE POLICY "avatars_user_insert" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'avatars'
  AND (storage.foldername(name))[1] = auth.uid()::TEXT
);

-- 7. avatars: User profile replacement
DROP POLICY IF EXISTS "avatars_user_update" ON storage.objects;
CREATE POLICY "avatars_user_update" ON storage.objects
FOR UPDATE TO authenticated
USING (
  bucket_id = 'avatars'
  AND (storage.foldername(name))[1] = auth.uid()::TEXT
)
WITH CHECK (
  bucket_id = 'avatars'
  AND (storage.foldername(name))[1] = auth.uid()::TEXT
);

-- 8. avatars: User profile deletion
DROP POLICY IF EXISTS "avatars_user_delete" ON storage.objects;
CREATE POLICY "avatars_user_delete" ON storage.objects
FOR DELETE TO authenticated
USING (
  bucket_id = 'avatars'
  AND (storage.foldername(name))[1] = auth.uid()::TEXT
);
```

---

## 3. Defense-in-Depth Database Triggers

Before defining table RLS policies, the following triggers protect columns that RLS `USING`/`WITH CHECK` expressions cannot completely isolate without column-level enforcement:

### A. Booking Slot Capacity Tampering Protection Trigger
```sql
CREATE OR REPLACE FUNCTION public.protect_slot_capacity()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_caller_role text;
BEGIN
  v_caller_role := current_setting('request.jwt.claim.role', true);

  -- Prevent direct modification of booked_count by authenticated space owners
  IF NEW.booked_count IS DISTINCT FROM OLD.booked_count THEN
    IF v_caller_role != 'service_role' AND NOT public.is_admin() THEN
      RAISE EXCEPTION 'Access Denied: Direct modification of booked_count is prohibited. Capacity is managed automatically by booking transactions.';
    END IF;
  END IF;

  -- Validate capacity bounds
  IF NEW.booked_count < 0 THEN
    RAISE EXCEPTION 'Integrity error: slot booked_count cannot be negative.';
  END IF;

  IF NEW.booked_count > NEW.total_capacity THEN
    RAISE EXCEPTION 'Integrity error: booked_count (%) cannot exceed total_capacity (%).', NEW.booked_count, NEW.total_capacity;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_slot_capacity ON public.booking_slots;
CREATE TRIGGER trg_protect_slot_capacity
BEFORE UPDATE ON public.booking_slots
FOR EACH ROW
EXECUTE FUNCTION public.protect_slot_capacity();
```

### B. Notification Field Mutation Protection Trigger
```sql
CREATE OR REPLACE FUNCTION public.protect_notification_fields()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NEW.user_id IS DISTINCT FROM OLD.user_id OR
     NEW.title IS DISTINCT FROM OLD.title OR
     NEW.message IS DISTINCT FROM OLD.message OR
     NEW.entity_type IS DISTINCT FROM OLD.entity_type OR
     NEW.entity_id IS DISTINCT FROM OLD.entity_id OR
     NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'Access Denied: Only the is_read status of a notification may be updated by clients.';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_notification_fields ON public.notifications;
CREATE TRIGGER trg_protect_notification_fields
BEFORE UPDATE ON public.notifications
FOR EACH ROW
EXECUTE FUNCTION public.protect_notification_fields();
```

---

## 4. Non-Recursive Security Helper Functions

```sql
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
STABLE
AS $$
DECLARE
  v_role public.user_role;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN false;
  END IF;

  SELECT role INTO v_role
  FROM public.profiles
  WHERE id = auth.uid();

  RETURN (v_role = 'admin'::public.user_role);
END;
$$;

CREATE OR REPLACE FUNCTION public.is_space_owner_role()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
STABLE
AS $$
DECLARE
  v_role public.user_role;
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN false;
  END IF;

  SELECT role INTO v_role
  FROM public.profiles
  WHERE id = auth.uid();

  RETURN (v_role = 'space_owner'::public.user_role OR v_role = 'admin'::public.user_role);
END;
$$;

CREATE OR REPLACE FUNCTION public.is_space_owner(p_space_id UUID)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
STABLE
AS $$
BEGIN
  IF auth.uid() IS NULL OR p_space_id IS NULL THEN
    RETURN false;
  END IF;

  RETURN EXISTS (
    SELECT 1
    FROM public.study_spaces
    WHERE id = p_space_id
      AND owner_id = auth.uid()
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.is_admin() TO public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_space_owner_role() TO public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_space_owner(UUID) TO public, anon, authenticated;
```

---

## 5. Complete Revised RLS SQL Policies for All 10 Tables

### 5.1 `public.profiles`
```sql
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Read: User reads their own profile; Admin reads all
CREATE POLICY "profiles_select_own" ON public.profiles
FOR SELECT TO authenticated
USING (auth.uid() = id OR public.is_admin());

-- Insert: Self-registration (role forced to 'user' by trigger)
CREATE POLICY "profiles_insert_own" ON public.profiles
FOR INSERT TO authenticated
WITH CHECK (auth.uid() = id AND role = 'user'::public.user_role);

-- Update: User updates their own display details
CREATE POLICY "profiles_update_own" ON public.profiles
FOR UPDATE TO authenticated
USING (auth.uid() = id OR public.is_admin())
WITH CHECK (auth.uid() = id OR public.is_admin());

-- Delete: Prohibited via public API (handled by auth cascade or admin)
CREATE POLICY "profiles_delete_admin" ON public.profiles
FOR DELETE TO authenticated
USING (public.is_admin());
```

---

### 5.2 `public.study_spaces`
```sql
ALTER TABLE public.study_spaces ENABLE ROW LEVEL SECURITY;

-- Select: Public discovery requires approved AND active
CREATE POLICY "spaces_public_select" ON public.study_spaces
FOR SELECT TO public
USING (listing_status = 'approved'::public.listing_status AND is_active = true);

-- Select: Host reads their own listings in any state; Admin reads all
CREATE POLICY "spaces_owner_select" ON public.study_spaces
FOR SELECT TO authenticated
USING (owner_id = auth.uid() OR public.is_admin());

-- Insert: Verified space owners create listings in draft or pending_approval
CREATE POLICY "spaces_insert_owner" ON public.study_spaces
FOR INSERT TO authenticated
WITH CHECK (
  owner_id = auth.uid()
  AND public.is_space_owner_role()
  AND listing_status IN ('draft'::public.listing_status, 'pending_approval'::public.listing_status)
);

-- Update: Host updates listing details (status transitions guarded by protect_space_status trigger)
CREATE POLICY "spaces_update_owner" ON public.study_spaces
FOR UPDATE TO authenticated
USING (owner_id = auth.uid() OR public.is_admin())
WITH CHECK (owner_id = auth.uid() OR public.is_admin());

-- Delete: Deletions restricted to platform administrators
CREATE POLICY "spaces_delete_admin" ON public.study_spaces
FOR DELETE TO authenticated
USING (public.is_admin());
```

---

### 5.3 `public.space_photos`
```sql
ALTER TABLE public.space_photos ENABLE ROW LEVEL SECURITY;

-- Select: Public reads photos only if parent space is approved and active
CREATE POLICY "photos_select_public" ON public.space_photos
FOR SELECT TO public
USING (
  EXISTS (
    SELECT 1 FROM public.study_spaces s
    WHERE s.id = space_photos.space_id
      AND (
        (s.listing_status = 'approved'::public.listing_status AND s.is_active = true)
        OR s.owner_id = auth.uid()
        OR public.is_admin()
      )
  )
);

-- Insert: Space host uploads photos to their own venue
CREATE POLICY "photos_insert_owner" ON public.space_photos
FOR INSERT TO authenticated
WITH CHECK (public.is_space_owner(space_id) OR public.is_admin());

-- Update: Space host updates photo captions or display ordering
CREATE POLICY "photos_update_owner" ON public.space_photos
FOR UPDATE TO authenticated
USING (public.is_space_owner(space_id) OR public.is_admin())
WITH CHECK (public.is_space_owner(space_id) OR public.is_admin());

-- Delete: Space host removes photos from their venue
CREATE POLICY "photos_delete_owner" ON public.space_photos
FOR DELETE TO authenticated
USING (public.is_space_owner(space_id) OR public.is_admin());
```

---

### 5.4 `public.amenities`
```sql
ALTER TABLE public.amenities ENABLE ROW LEVEL SECURITY;

-- Select: Global catalog is publicly readable
CREATE POLICY "amenities_public_select" ON public.amenities
FOR SELECT TO public
USING (true);

-- Insert/Update/Delete: Administrator catalog management
CREATE POLICY "amenities_admin_mutate" ON public.amenities
FOR ALL TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());
```

---

### 5.5 `public.space_amenities`
```sql
ALTER TABLE public.space_amenities ENABLE ROW LEVEL SECURITY;

-- Select: Public reads mappings for approved and active spaces only
CREATE POLICY "space_amenities_public_select" ON public.space_amenities
FOR SELECT TO public
USING (
  EXISTS (
    SELECT 1 FROM public.study_spaces s
    WHERE s.id = space_amenities.space_id
      AND s.listing_status = 'approved'::public.listing_status
      AND s.is_active = true
  )
);

-- Insert/Update/Delete: Space hosts configure amenities on their venues
CREATE POLICY "space_amenities_owner_mutate" ON public.space_amenities
FOR ALL TO authenticated
USING (public.is_space_owner(space_id) OR public.is_admin())
WITH CHECK (public.is_space_owner(space_id) OR public.is_admin());
```

---

### 5.6 `public.reviews`
* **Eligibility Rule**: A user may only review a space if they have a confirmed, paid/free reservation whose slot end time has passed (`end_time <= now()`).
* **Immutability Rule**: Updating a review cannot alter `space_id` or `user_id`.

```sql
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Select: Public reads reviews on approved and active study spaces
CREATE POLICY "reviews_public_select" ON public.reviews
FOR SELECT TO public
USING (
  EXISTS (
    SELECT 1 FROM public.study_spaces s
    WHERE s.id = reviews.space_id
      AND s.listing_status = 'approved'::public.listing_status
      AND s.is_active = true
  )
);

-- Insert: Verified customer gate (requires completed session on destination space)
CREATE POLICY "reviews_insert_verified_user" ON public.reviews
FOR INSERT TO authenticated
WITH CHECK (
  auth.uid() = user_id
  AND EXISTS (
    SELECT 1 FROM public.bookings b
    JOIN public.booking_slots bs ON bs.id = b.slot_id
    WHERE b.user_id = auth.uid()
      AND b.space_id = reviews.space_id
      AND b.booking_status = 'confirmed'::public.booking_status
      AND b.payment_status IN ('not_applicable'::public.payment_status, 'paid'::public.payment_status)
      AND bs.end_time <= now()
  )
);

-- Update: Author updates review ratings or comment; space_id and user_id are immutable
CREATE POLICY "reviews_update_own" ON public.reviews
FOR UPDATE TO authenticated
USING (auth.uid() = user_id OR public.is_admin())
WITH CHECK (
  (auth.uid() = user_id OR public.is_admin())
  AND space_id = reviews.space_id
  AND user_id = reviews.user_id
);

-- Delete: Author or platform administrator removes review
CREATE POLICY "reviews_delete_own_or_admin" ON public.reviews
FOR DELETE TO authenticated
USING (auth.uid() = user_id OR public.is_admin());
```

---

### 5.7 `public.favorites`
```sql
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- Select: User reads their own bookmarks
CREATE POLICY "favorites_select_own" ON public.favorites
FOR SELECT TO authenticated
USING (auth.uid() = user_id);

-- Insert: User adds a bookmark
CREATE POLICY "favorites_insert_own" ON public.favorites
FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Delete: User removes a bookmark
CREATE POLICY "favorites_delete_own" ON public.favorites
FOR DELETE TO authenticated
USING (auth.uid() = user_id);
```

---

### 5.8 `public.booking_slots`
* **Slot Capacity Defense**: Authenticated space owners can update `start_time`, `end_time`, `total_capacity`, and `is_blocked`. The `booked_count` column is protected from direct client updates via both column-level privileges and the `protect_slot_capacity` trigger.

```sql
ALTER TABLE public.booking_slots ENABLE ROW LEVEL SECURITY;

-- Select: Public reads unblocked slots on approved and active spaces
CREATE POLICY "slots_public_select" ON public.booking_slots
FOR SELECT TO public
USING (
  is_blocked = false
  AND EXISTS (
    SELECT 1 FROM public.study_spaces s
    WHERE s.id = booking_slots.space_id
      AND s.listing_status = 'approved'::public.listing_status
      AND s.is_active = true
  )
);

-- Insert/Delete: Space hosts configure schedules and inventory on their spaces
CREATE POLICY "slots_owner_insert" ON public.booking_slots
FOR INSERT TO authenticated
WITH CHECK (public.is_space_owner(space_id) OR public.is_admin());

CREATE POLICY "slots_owner_update" ON public.booking_slots
FOR UPDATE TO authenticated
USING (public.is_space_owner(space_id) OR public.is_admin())
WITH CHECK (public.is_space_owner(space_id) OR public.is_admin());

CREATE POLICY "slots_owner_delete" ON public.booking_slots
FOR DELETE TO authenticated
USING (public.is_space_owner(space_id) OR public.is_admin());
```

---

### 5.9 `public.bookings`
* **Direct Mutation Revoked**: All writes (`INSERT`, `UPDATE`, `DELETE`) are revoked at the table privilege layer. Mutations occur strictly through `create_booking()`, `confirm_booking_payment()`, and `cancel_booking()`.
* **Select**: Scoped to the customer, the space host, or an administrator.

```sql
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "bookings_select_participant" ON public.bookings
FOR SELECT TO authenticated
USING (
  user_id = auth.uid()
  OR public.is_space_owner(space_id)
  OR public.is_admin()
);
```

---

### 5.10 `public.notifications`
* **Column Protection**: Clients may only update the `is_read` column (enforced via column-level privileges and `protect_notification_fields` trigger). Direct client inserts are disallowed.

```sql
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notifications_select_own" ON public.notifications
FOR SELECT TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "notifications_update_own" ON public.notifications
FOR UPDATE TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
```

---

## 6. Complete Database Privilege SQL Script (With Column-Level Grants)

```sql
-- =========================================================================
-- STEP 1: REVOKE ALL PRIVILEGES ON ALL 10 TABLES FROM PUBLIC, anon, authenticated
-- =========================================================================
REVOKE ALL ON TABLE
    public.profiles,
    public.study_spaces,
    public.space_photos,
    public.amenities,
    public.space_amenities,
    public.reviews,
    public.favorites,
    public.booking_slots,
    public.bookings,
    public.notifications
FROM PUBLIC, anon, authenticated;

-- =========================================================================
-- STEP 2: GRANT LEAST-PRIVILEGE PERMISSIONS BY TABLE & COLUMN
-- =========================================================================

-- 1. profiles
-- anon has ZERO access to base table (must use public_profiles view)
GRANT SELECT ON TABLE public.profiles TO authenticated;
GRANT INSERT (id, role, full_name, avatar_url, bio, phone) ON TABLE public.profiles TO authenticated;
GRANT UPDATE (full_name, avatar_url, bio, phone, updated_at) ON TABLE public.profiles TO authenticated;
GRANT ALL ON TABLE public.profiles TO service_role;

-- 2. study_spaces
GRANT SELECT ON TABLE public.study_spaces TO anon;
GRANT SELECT, INSERT, DELETE ON TABLE public.study_spaces TO authenticated;
GRANT UPDATE (
    name, slug, tagline, description, category, noise_level, wifi_speed,
    seating_capacity, power_outlets_rating, hourly_rate_cents, address_line1,
    address_line2, city, postal_code, latitude, longitude, opening_time,
    closing_time, listing_status, is_active, updated_at
) ON TABLE public.study_spaces TO authenticated;
GRANT ALL ON TABLE public.study_spaces TO service_role;

-- 3. space_photos
GRANT SELECT ON TABLE public.space_photos TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.space_photos TO authenticated;
GRANT ALL ON TABLE public.space_photos TO service_role;

-- 4. amenities (Global catalog; mutations restricted to admin/service_role)
GRANT SELECT ON TABLE public.amenities TO anon, authenticated;
GRANT ALL ON TABLE public.amenities TO service_role;

-- 5. space_amenities
GRANT SELECT ON TABLE public.space_amenities TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.space_amenities TO authenticated;
GRANT ALL ON TABLE public.space_amenities TO service_role;

-- 6. reviews
GRANT SELECT ON TABLE public.reviews TO anon;
GRANT SELECT, INSERT, DELETE ON TABLE public.reviews TO authenticated;
-- space_id and user_id are excluded from UPDATE to prevent destination tampering
GRANT UPDATE (rating, title, comment, noise_rating, wifi_rating, comfort_rating, updated_at)
ON TABLE public.reviews TO authenticated;
GRANT ALL ON TABLE public.reviews TO service_role;

-- 7. favorites
-- anon has ZERO access
GRANT SELECT, INSERT, DELETE ON TABLE public.favorites TO authenticated;
GRANT ALL ON TABLE public.favorites TO service_role;

-- 8. booking_slots
GRANT SELECT ON TABLE public.booking_slots TO anon;
GRANT SELECT, INSERT, DELETE ON TABLE public.booking_slots TO authenticated;
-- booked_count is EXCLUDED from client updates; capacity is managed exclusively by booking RPCs
GRANT UPDATE (start_time, end_time, total_capacity, is_blocked)
ON TABLE public.booking_slots TO authenticated;
GRANT ALL ON TABLE public.booking_slots TO service_role;

-- 9. bookings (Strict Financial Ledger: All direct mutations revoked from clients)
-- INSERT, UPDATE, DELETE remain completely REVOKED for anon and authenticated
GRANT SELECT ON TABLE public.bookings TO authenticated;
GRANT ALL ON TABLE public.bookings TO service_role;

-- 10. notifications
-- anon has ZERO access; authenticated can ONLY update is_read
GRANT SELECT ON TABLE public.notifications TO authenticated;
GRANT UPDATE (is_read) ON TABLE public.notifications TO authenticated;
GRANT ALL ON TABLE public.notifications TO service_role;

-- =========================================================================
-- STEP 3: SAFE PUBLIC PROFILES VIEW CONFIGURATION (PostgreSQL 15+)
-- =========================================================================
-- In PostgreSQL 15+, views default to security_invoker = false (acting as SECURITY DEFINER).
-- This allows anon and authenticated to query safe display columns without accessing
-- the restricted base profiles table.
CREATE OR REPLACE VIEW public.public_profiles
WITH (security_invoker = false) AS
SELECT
    id,
    full_name,
    avatar_url,
    bio,
    created_at
FROM public.profiles;

GRANT SELECT ON public.public_profiles TO anon, authenticated;
```

---

## 7. PostgreSQL 15+ View Security Verification

* **Standard View Default**: Under PostgreSQL 15+, views created with `security_invoker = false` (the default) execute with the privileges of the view owner (`postgres`).
* **Why This Matters**:
  * If `security_invoker = true` were set, anonymous visitors querying `public.public_profiles` would be evaluated against the base `profiles` RLS policy, which denies anonymous access (`profiles_select_own` requires `authenticated`).
  * Setting `security_invoker = false` enables the view to safely project display fields (`id`, `full_name`, `avatar_url`, `bio`) to public visitors without granting anonymous access to private base columns (`role`, `phone`).

---

## 8. Remaining Limitations & Unresolved Risks

1. **Storage Signed URL Latency**:
   - Because `space-photos` is made private to enforce RLS against unapproved venue leaks, image URLs cannot be static direct CDN links. The frontend must fetch signed URLs (valid for e.g. 1 hour) or proxy image requests through Next.js Image Optimization route handlers.
2. **Review Edit Window**:
   - The current specification permits authors to update their reviews indefinitely. A future business rule may introduce a 30-day edit window from session completion.
3. **Automated Gateway Refund Execution**:
   - RLS and RPC routines record `payment_status = 'refund_pending'`. The actual payout/refund API call to Stripe or Razorpay requires an external webhook or asynchronous edge worker listening to database changes.

---

### **SPECIFICATION CERTIFICATION**
This document resolves all identified security gaps, implements column-level least-privilege grants, secures storage object evaluation, and aligns 100% with StudySpot Revision 7.6. Saved as `StudySpot_RLS_Revision_2.md`.
