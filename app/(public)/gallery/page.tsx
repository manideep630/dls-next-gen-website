import { getPublicGalleryItems } from "@/lib/queries";
import {
  isValidYoutubeUrl,
  getYoutubeThumbnailUrl,
  getYoutubeEmbedUrl,
} from "@/lib/youtube";
import { GalleryView, type LocalPhoto, type LocalVideo } from "./GalleryView";

export const revalidate = 60;

export default async function GalleryPage() {
  const photos: LocalPhoto[] = [];
  const videos: LocalVideo[] = [];

  const data = await getPublicGalleryItems();
  if (data) {
    for (const r of data) {
      if (r.type === "video") {
        const raw = r.video_url || "";
        const isYt = isValidYoutubeUrl(raw);
        videos.push({
          title: r.title || "Untitled",
          description: r.description || "",
          videoUrl: raw,
          isYoutube: isYt,
          embedUrl: isYt ? getYoutubeEmbedUrl(raw) : null,
          thumbnail: isYt ? getYoutubeThumbnailUrl(raw) : null,
        });
      } else {
        photos.push({
          src: r.image_url || "/images/gallery-placeholder-1.svg",
          title: r.title || "Untitled",
          description: r.description || "",
        });
      }
    }
  }

  return <GalleryView photos={photos} videos={videos} />;
}
