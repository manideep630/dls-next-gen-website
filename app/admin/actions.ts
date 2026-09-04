"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isValidYoutubeUrl } from "@/lib/youtube";

export type LoginState = { error: string };

export async function login(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const supabase = await createClient();

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const { error } = await supabase.auth.signInWithPassword(data);

  if (error) {
    return {
      error: error.message || "Invalid email or password. Please try again.",
    };
  }

  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export type ActionResult<T = never> =
  | { ok: true; data?: T; message?: string }
  | { ok: false; error: string };

function ok<T = never>(data?: T, message?: string): ActionResult<T> {
  return { ok: true, data, message };
}

function err<T = never>(error: string): ActionResult<T> {
  return { ok: false, error };
}

// ============================================================
// EVENT CATEGORIES
// ============================================================
export type EventCategoryInput = {
  title: string;
  description?: string | null;
  image_url?: string | null;
  sort_order?: number | null;
};

export type EventCategoryRow = {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  sort_order: number | null;
  created_at: string | null;
  updated_at: string | null;
};

export async function listEventCategories(): Promise<
  ActionResult<EventCategoryRow[]>
> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("event_categories")
      .select("*")
      .order("sort_order", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false });
    if (error) return err(error.message);
    return ok((data as EventCategoryRow[]) ?? []);
  } catch (e: any) {
    return err(e?.message || "Failed to load event categories.");
  }
}

export async function createEventCategory(
  input: EventCategoryInput
): Promise<ActionResult<EventCategoryRow>> {
  try {
    if (!input.title?.trim()) return err("Title is required.");
    const supabase = await createClient();
    const payload = {
      title: input.title.trim(),
      description: input.description || null,
      image_url: input.image_url || null,
      sort_order: typeof input.sort_order === "number" ? input.sort_order : null,
    };
    const { data, error } = await supabase
      .from("event_categories")
      .insert(payload)
      .select("*")
      .limit(1);
    if (error) return err(error.message);
    const row = (data as EventCategoryRow[])?.[0];
    revalidatePath("/admin/events");
    revalidatePath("/events");
    revalidatePath("/");
    return ok(row, "Event category created successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to create event category.");
  }
}

export async function updateEventCategory(
  id: string,
  input: EventCategoryInput
): Promise<ActionResult<EventCategoryRow>> {
  try {
    if (!id) return err("Missing id.");
    if (!input.title?.trim()) return err("Title is required.");
    const supabase = await createClient();
    const payload = {
      title: input.title.trim(),
      description: input.description || null,
      image_url: input.image_url || null,
      sort_order: typeof input.sort_order === "number" ? input.sort_order : null,
    };
    const { data, error } = await supabase
      .from("event_categories")
      .update(payload)
      .eq("id", id)
      .select("*")
      .limit(1);
    if (error) return err(error.message);
    const row = (data as EventCategoryRow[])?.[0];
    revalidatePath("/admin/events");
    revalidatePath("/events");
    revalidatePath("/");
    return ok(row, "Event category updated successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to update event category.");
  }
}

export async function deleteEventCategory(
  id: string
): Promise<ActionResult> {
  try {
    if (!id) return err("Missing id.");
    const supabase = await createClient();
    const { error } = await supabase
      .from("event_categories")
      .delete()
      .eq("id", id);
    if (error) return err(error.message);
    revalidatePath("/admin/events");
    revalidatePath("/events");
    revalidatePath("/");
    return ok(undefined, "Event category deleted successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to delete event category.");
  }
}

// ============================================================
// LEADERBOARD ENTRIES
// Actual DB columns: id, category, position, student_name,
//   institution_name, created_at, updated_at
// ============================================================
export type LeaderboardCategory = "schools" | "intermediate" | "undergraduate";

export type LeaderboardEntryInput = {
  category: LeaderboardCategory | string;
  position: number;
  student_name: string;
  institution_name: string;
};

export type LeaderboardEntryRow = {
  id: string;
  category: string;
  position: number | null;
  student_name: string | null;
  institution_name: string | null;
  created_at: string | null;
  updated_at: string | null;
  [k: string]: any;
};

export async function listLeaderboardEntries(): Promise<
  ActionResult<LeaderboardEntryRow[]>
> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("leaderboard_entries")
      .select("id,category,position,student_name,institution_name,created_at,updated_at")
      .order("category", { ascending: true })
      .order("position", { ascending: true, nullsFirst: false });
    if (error) return err(error.message);
    return ok((data as LeaderboardEntryRow[]) ?? []);
  } catch (e: any) {
    return err(e?.message || "Failed to load leaderboard entries.");
  }
}

function mapLeaderboardInput(input: LeaderboardEntryInput): Record<string, any> {
  return {
    category: input.category,
    position: typeof input.position === "number" ? input.position : null,
    student_name: input.student_name?.trim() || null,
    institution_name: input.institution_name?.trim() || null,
  };
}

export async function createLeaderboardEntry(
  input: LeaderboardEntryInput
): Promise<ActionResult<LeaderboardEntryRow>> {
  try {
    if (!input.category) return err("Category is required.");
    if (!input.student_name?.trim()) return err("Student name is required.");
    if (!input.institution_name?.trim()) return err("School / College is required.");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("leaderboard_entries")
      .insert(mapLeaderboardInput(input))
      .select("*")
      .limit(1);
    if (error) return err(error.message);
    const row = (data as LeaderboardEntryRow[])?.[0];
    revalidatePath("/admin/leaderboard");
    revalidatePath("/leaderboard");
    return ok(row, "Leaderboard entry created successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to create leaderboard entry.");
  }
}

export async function updateLeaderboardEntry(
  id: string,
  input: LeaderboardEntryInput
): Promise<ActionResult<LeaderboardEntryRow>> {
  try {
    if (!id) return err("Missing id.");
    if (!input.category) return err("Category is required.");
    if (!input.student_name?.trim()) return err("Student name is required.");
    if (!input.institution_name?.trim()) return err("School / College is required.");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("leaderboard_entries")
      .update(mapLeaderboardInput(input))
      .eq("id", id)
      .select("*")
      .limit(1);
    if (error) return err(error.message);
    const row = (data as LeaderboardEntryRow[])?.[0];
    revalidatePath("/admin/leaderboard");
    revalidatePath("/leaderboard");
    return ok(row, "Leaderboard entry updated successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to update leaderboard entry.");
  }
}

export async function deleteLeaderboardEntry(
  id: string
): Promise<ActionResult> {
  try {
    if (!id) return err("Missing id.");
    const supabase = await createClient();
    const { error } = await supabase
      .from("leaderboard_entries")
      .delete()
      .eq("id", id);
    if (error) return err(error.message);
    revalidatePath("/admin/leaderboard");
    revalidatePath("/leaderboard");
    return ok(undefined, "Leaderboard entry deleted successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to delete leaderboard entry.");
  }
}

// ============================================================
// GALLERY ITEMS
// Actual DB columns: id, title, type (NOT item_type), description,
//   image_url, video_url, sort_order, created_at, updated_at
// Note: youtube_id and event_category_id do NOT exist in the DB
// YouTube URL helpers live in @/lib/youtube.ts (not in a "use server" file).
// ============================================================
export type GalleryItemType = "image" | "video";

export type GalleryItemInput = {
  title: string;
  description?: string | null;
  image_url?: string | null;
  video_url?: string | null;
  type?: GalleryItemType | string | null;
  sort_order?: number | null;
};

export type GalleryItemRow = {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  video_url: string | null;
  type: string | null;
  sort_order: number | null;
  created_at: string | null;
  updated_at: string | null;
  [k: string]: any;
};

export async function listGalleryItems(): Promise<
  ActionResult<GalleryItemRow[]>
> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("gallery_items")
      .select("id,title,description,image_url,video_url,type,sort_order,created_at,updated_at")
      .order("sort_order", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false });
    if (error) return err(error.message);
    return ok((data as GalleryItemRow[]) ?? []);
  } catch (e: any) {
    return err(e?.message || "Failed to load gallery items.");
  }
}

function mapGalleryInput(input: GalleryItemInput): Record<string, any> {
  const type = input.type || null;
  const isVideo = type === "video";
  const rawVideo = isVideo ? input.video_url?.trim() || null : null;
  const validVideo = rawVideo && isValidYoutubeUrl(rawVideo) ? rawVideo : null;
  return {
    title: input.title.trim(),
    description: input.description || null,
    image_url: isVideo ? null : input.image_url || null,
    video_url: isVideo ? validVideo : input.video_url || null,
    type,
    sort_order: typeof input.sort_order === "number" ? input.sort_order : null,
  };
}

export async function uploadGalleryImage(
  formData: FormData
): Promise<ActionResult<string>> {
  try {
    const file = formData.get("file") as File;
    if (!file) return err("No file provided.");

    // Validate size (5MB limit)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return err("File size exceeds 5MB limit.");
    }

    // Validate type
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!validTypes.includes(file.type)) {
      return err("Invalid file type. Only JPG, PNG, WEBP, and GIF are allowed.");
    }

    const supabase = await createClient();

    // Sanitize filename and create unique path
    const fileExt = file.name.split('.').pop();
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const uniquePath = `${crypto.randomUUID()}-${sanitizedName}`;

    // Upload to 'gallery' bucket
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("gallery")
      .upload(uniquePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) return err(uploadError.message);

    // Get the public URL
    const { data: { publicUrl } } = supabase.storage
      .from("gallery")
      .getPublicUrl(uploadData.path);

    return ok(publicUrl, "Image uploaded successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to upload image.");
  }
}

export async function createGalleryItem(
  input: GalleryItemInput
): Promise<ActionResult<GalleryItemRow>> {
  try {
    if (!input.title?.trim()) return err("Title is required.");
    const type = input.type || "image";
    if (type === "video") {
      const raw = input.video_url?.trim() || "";
      if (!raw) return err("YouTube video URL is required.");
      if (!isValidYoutubeUrl(raw)) return err("Please enter a valid YouTube video URL.");
    }
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("gallery_items")
      .insert(mapGalleryInput(input))
      .select("*")
      .limit(1);
    if (error) return err(error.message);
    const row = (data as GalleryItemRow[])?.[0];
    revalidatePath("/admin/gallery");
    revalidatePath("/gallery");
    revalidatePath("/");
    return ok(row, "Gallery item created successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to create gallery item.");
  }
}

export async function updateGalleryItem(
  id: string,
  input: GalleryItemInput
): Promise<ActionResult<GalleryItemRow>> {
  try {
    if (!id) return err("Missing id.");
    if (!input.title?.trim()) return err("Title is required.");
    const type = input.type || "image";
    if (type === "video") {
      const raw = input.video_url?.trim() || "";
      if (!raw) return err("YouTube video URL is required.");
      if (!isValidYoutubeUrl(raw)) return err("Please enter a valid YouTube video URL.");
    }
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("gallery_items")
      .update(mapGalleryInput(input))
      .eq("id", id)
      .select("*")
      .limit(1);
    if (error) return err(error.message);
    const row = (data as GalleryItemRow[])?.[0];
    revalidatePath("/admin/gallery");
    revalidatePath("/gallery");
    revalidatePath("/");
    return ok(row, "Gallery item updated successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to update gallery item.");
  }
}

export async function deleteGalleryItem(id: string): Promise<ActionResult> {
  try {
    if (!id) return err("Missing id.");
    const supabase = await createClient();

    // Fetch the item first to get the image_url
    const { data: item } = await supabase
      .from("gallery_items")
      .select("image_url")
      .eq("id", id)
      .single();

    // Delete the database record
    const { error } = await supabase
      .from("gallery_items")
      .delete()
      .eq("id", id);
    if (error) return err(error.message);

    // Attempt to delete the storage file if it belongs to our bucket
    if (item?.image_url && item.image_url.includes("/storage/v1/object/public/gallery/")) {
      const pathParts = item.image_url.split("/storage/v1/object/public/gallery/");
      if (pathParts.length === 2) {
        const filePath = pathParts[1];
        // Don't await/block on this or fail the DB deletion if this fails.
        // If it fails (e.g. lack of permissions), we log it server-side.
        supabase.storage.from("gallery").remove([filePath]).then(({ error }) => {
          if (error) console.error("Failed to delete storage file:", error.message);
        });
      }
    }

    revalidatePath("/admin/gallery");
    revalidatePath("/gallery");
    revalidatePath("/");
    return ok(undefined, "Gallery item deleted successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to delete gallery item.");
  }
}

// ============================================================
// CERTIFICATES
// Actual DB columns: id, type (NOT certificate_type), issued_date,
//   created_at, updated_at
// Note: recipient_name, institution_name, event_name, rank_achieved,
//   certificate_url, certificate_number, notes do NOT exist in the DB
// ============================================================
export type CertificateType = "participation" | "winner" | "appreciation";

export type CertificateInput = {
  type: CertificateType | string;
  issued_date?: string | null;
};

export type CertificateRow = {
  id: string;
  type: string | null;
  issued_date: string | null;
  created_at: string | null;
  updated_at: string | null;
  [k: string]: any;
};

export async function listCertificates(): Promise<
  ActionResult<CertificateRow[]>
> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("certificates")
      .select("*")
      .order("issued_date", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });
    if (error) return err(error.message);
    return ok((data as CertificateRow[]) ?? []);
  } catch (e: any) {
    return err(e?.message || "Failed to load certificates.");
  }
}

function mapCertificateInput(input: CertificateInput): Record<string, any> {
  return {
    type: input.type || null,
    issued_date: input.issued_date || null,
  };
}

export async function createCertificate(
  input: CertificateInput
): Promise<ActionResult<CertificateRow>> {
  try {
    if (!input.type) return err("Certificate type is required.");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("certificates")
      .insert(mapCertificateInput(input))
      .select("*")
      .limit(1);
    if (error) return err(error.message);
    const row = (data as CertificateRow[])?.[0];
    revalidatePath("/admin/certificates");
    revalidatePath("/certificates");
    return ok(row, "Certificate created successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to create certificate.");
  }
}

export async function updateCertificate(
  id: string,
  input: CertificateInput
): Promise<ActionResult<CertificateRow>> {
  try {
    if (!id) return err("Missing id.");
    if (!input.type) return err("Certificate type is required.");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("certificates")
      .update(mapCertificateInput(input))
      .eq("id", id)
      .select("*")
      .limit(1);
    if (error) return err(error.message);
    const row = (data as CertificateRow[])?.[0];
    revalidatePath("/admin/certificates");
    revalidatePath("/certificates");
    return ok(row, "Certificate updated successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to update certificate.");
  }
}

export async function deleteCertificate(id: string): Promise<ActionResult> {
  try {
    if (!id) return err("Missing id.");
    const supabase = await createClient();
    const { error } = await supabase
      .from("certificates")
      .delete()
      .eq("id", id);
    if (error) return err(error.message);
    revalidatePath("/admin/certificates");
    revalidatePath("/certificates");
    return ok(undefined, "Certificate deleted successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to delete certificate.");
  }
}

// ============================================================
// ENQUIRIES
// ============================================================
export type EnquiryStatus = "new" | "contacted" | "closed";

export type EnquiryRow = {
  id: string;
  institution_name: string | null;
  contact_person: string | null;
  phone: string | null;
  email: string | null;
  location: string | null;
  interested_competition: string | null;
  message: string | null;
  status: string | null;
  created_at: string | null;
  updated_at: string | null;
  [k: string]: any;
};

export type EnquiryInput = {
  institution_name: string;
  contact_person: string;
  phone: string;
  email?: string | null;
  location?: string | null;
  interested_competition: string;
  message: string;
};

export async function createEnquiry(
  input: EnquiryInput
): Promise<ActionResult<EnquiryRow>> {
  try {
    const supabase = await createClient();
    const payload = {
      institution_name: input.institution_name.trim(),
      contact_person: input.contact_person.trim(),
      phone: input.phone.trim(),
      email: input.email?.trim() || null,
      location: input.location?.trim() || null,
      interested_competition: input.interested_competition.trim(),
      message: input.message.trim(),
      status: "new",
    };

    const { data, error } = await supabase
      .from("enquiries")
      .insert(payload)
      .select("*")
      .limit(1);

    if (error) return err(error.message);
    
    const row = (data as EnquiryRow[])?.[0];
    if (!row) return err("Failed to create enquiry row.");

    // No need to revalidate path here since this is public, 
    // but we can revalidate admin dashboard if needed
    // revalidatePath("/admin/enquiries");

    return ok(row, "Enquiry submitted successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to submit enquiry.");
  }
}

export async function listEnquiries(): Promise<ActionResult<EnquiryRow[]>> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) return err(error.message);
    return ok((data as EnquiryRow[]) ?? []);
  } catch (e: any) {
    return err(e?.message || "Failed to load enquiries.");
  }
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus | string
): Promise<ActionResult<EnquiryRow>> {
  try {
    if (!id) return err("Missing id.");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id)
      .select("*")
      .limit(1);
    if (error) return err(error.message);
    const row = (data as EnquiryRow[])?.[0];
    revalidatePath("/admin/enquiries");
    revalidatePath("/admin");
    return ok(row, "Enquiry status updated.");
  } catch (e: any) {
    return err(e?.message || "Failed to update enquiry status.");
  }
}

export async function deleteEnquiry(id: string): Promise<ActionResult> {
  try {
    if (!id) return err("Missing id.");
    const supabase = await createClient();
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (error) return err(error.message);
    revalidatePath("/admin/enquiries");
    revalidatePath("/admin");
    return ok(undefined, "Enquiry deleted successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to delete enquiry.");
  }
}

// ============================================================
// WEBSITE STATISTICS
// Table: public.website_statistics
// Columns: id, key, value, label, sort_order, created_at, updated_at
// ============================================================
export type WebsiteStatRow = {
  id: string;
  key: string;
  value: string;
  label: string;
  sort_order: number | null;
  created_at: string | null;
  updated_at: string | null;
};

export type WebsiteStatUpdate = {
  key: string;
  value: string;
  label: string;
};

export async function listWebsiteStatistics(): Promise<
  ActionResult<WebsiteStatRow[]>
> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("website_statistics")
      .select("id,key,value,label,sort_order")
      .order("sort_order", { ascending: true, nullsFirst: false })
      .order("key", { ascending: true });
    if (error) return err(error.message);
    return ok((data as WebsiteStatRow[]) ?? []);
  } catch (e: any) {
    return err(e?.message || "Failed to load website statistics.");
  }
}

export async function updateWebsiteStatistic(
  key: string,
  value: string,
  label: string
): Promise<ActionResult<WebsiteStatRow>> {
  try {
    if (!key.trim()) return err("Missing stat key.");
    if (!value.trim()) return err("Value cannot be empty.");
    if (!label.trim()) return err("Label cannot be empty.");
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("website_statistics")
      .update({ value: value.trim(), label: label.trim() })
      .eq("key", key.trim())
      .select("*")
      .limit(1);
    if (error) return err(error.message);
    const row = (data as WebsiteStatRow[])?.[0];
    if (!row) return err("Stat key not found.");
    revalidatePath("/");
    revalidatePath("/admin/content");
    return ok(row, "Statistic updated successfully.");
  } catch (e: any) {
    return err(e?.message || "Failed to update statistic.");
  }
}
