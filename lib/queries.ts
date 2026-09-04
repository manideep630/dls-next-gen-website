import { createPublicClient } from "./supabase/public";
import type { 
  EventCategoryRow, 
  LeaderboardEntryRow, 
  GalleryItemRow, 
  WebsiteStatRow,
  CertificateRow
} from "@/app/admin/actions";

// Use public client so we don't read cookies and opt into dynamic rendering
export async function getPublicEventCategories(): Promise<EventCategoryRow[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("event_categories")
      .select("*")
      .order("sort_order", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false });
    
    if (error) {
      console.error("Error fetching event categories:", error.message);
      return [];
    }
    return (data as EventCategoryRow[]) || [];
  } catch (err) {
    console.error("Error in getPublicEventCategories:", err);
    return [];
  }
}

export async function getPublicWebsiteStatistics(): Promise<WebsiteStatRow[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("website_statistics")
      .select("id,key,value,label,sort_order")
      .order("sort_order", { ascending: true, nullsFirst: false })
      .order("key", { ascending: true });
    
    if (error) {
      console.error("Error fetching website statistics:", error.message);
      return [];
    }
    return (data as WebsiteStatRow[]) || [];
  } catch (err) {
    console.error("Error in getPublicWebsiteStatistics:", err);
    return [];
  }
}

export async function getPublicGalleryItems(): Promise<GalleryItemRow[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("gallery_items")
      .select("id,title,description,image_url,video_url,type,sort_order,created_at,updated_at")
      .order("sort_order", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false });
    
    if (error) {
      console.error("Error fetching gallery items:", error.message);
      return [];
    }
    return (data as GalleryItemRow[]) || [];
  } catch (err) {
    console.error("Error in getPublicGalleryItems:", err);
    return [];
  }
}

export async function getPublicLeaderboardEntries(): Promise<LeaderboardEntryRow[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("leaderboard_entries")
      .select("id,category,position,student_name,institution_name,created_at,updated_at")
      .order("category", { ascending: true })
      .order("position", { ascending: true, nullsFirst: false });
      
    if (error) {
      console.error("Error fetching leaderboard entries:", error.message);
      return [];
    }
    return (data as LeaderboardEntryRow[]) || [];
  } catch (err) {
    console.error("Error in getPublicLeaderboardEntries:", err);
    return [];
  }
}

export async function getPublicCertificates(): Promise<CertificateRow[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("certificates")
      .select("*")
      .order("issued_date", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });
      
    if (error) {
      console.error("Error fetching certificates:", error.message);
      return [];
    }
    return (data as CertificateRow[]) || [];
  } catch (err) {
    console.error("Error in getPublicCertificates:", err);
    return [];
  }
}
