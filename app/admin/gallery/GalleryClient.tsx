"use client";

import * as React from "react";
import Image from "next/image";
import { Images, Pencil, Trash2, Film, Camera, ExternalLink } from "lucide-react";
import { AdminSectionPage } from "@/components/admin/AdminSectionPage";
import {
  useToast,
  ToastHost,
  ConfirmDialog,
  Modal,
  Input,
  Textarea,
  Select,
  EmptyState,
  Loading,
  ErrorState,
  Button,
  Badge,
  Spinner,
  formatDate,
} from "@/components/admin/CrudShared";
import {
  type GalleryItemRow,
  listGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
  uploadGalleryImage,
} from "@/app/admin/actions";
import {
  isValidYoutubeUrl,
  getYoutubeThumbnailUrl,
  DLS_YOUTUBE_CHANNEL_URL,
} from "@/lib/youtube";
import { cn } from "@/lib/utils";

type FormState = {
  title: string;
  description: string;
  type: "image" | "video" | "";
  image_url: string;
  video_url: string;
  sort_order: string;
};

const EMPTY: FormState = {
  title: "",
  description: "",
  type: "image",
  image_url: "",
  video_url: "",
  sort_order: "",
};

const TYPE_OPTIONS = [
  { value: "image", label: "Photo" },
  { value: "video", label: "Video" },
];

export function AdminGalleryClient() {
  const [rows, setRows] = React.useState<GalleryItemRow[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState("");
  const [typeFilter, setTypeFilter] = React.useState<string>("all");

  const [formOpen, setFormOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<GalleryItemRow | null>(null);
  const [form, setForm] = React.useState<FormState>(EMPTY);
  const [formErrors, setFormErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
  const [formLoading, setFormLoading] = React.useState(false);

  const [imageFile, setImageFile] = React.useState<File | null>(null);
  const [imagePreview, setImagePreview] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const [delTarget, setDelTarget] = React.useState<GalleryItemRow | null>(null);
  const [delLoading, setDelLoading] = React.useState(false);

  const { toast, setToast } = useToast();

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await listGalleryItems();
    if (res.ok) {
      setRows(res.data ?? []);
    } else {
      setRows([]);
      setError(res.error);
    }
    setLoading(false);
  }, []);

  React.useEffect(() => {
    void load();
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY);
    setFormErrors({});
    setImageFile(null);
    setImagePreview(null);
    setFormOpen(true);
  };

  const openEdit = (row: GalleryItemRow) => {
    setEditing(row);
    setForm({
      title: row.title ?? "",
      description: row.description ?? "",
      type: (row.type as "image" | "video") ?? "",
      image_url: row.image_url ?? "",
      video_url: row.video_url ?? "",
      sort_order:
        row.sort_order ?? row.sort_order === 0
          ? String(row.sort_order)
          : "",
    });
    setFormErrors({});
    setImageFile(null);
    setImagePreview(null);
    setFormOpen(true);
  };

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {};
    if (!form.title.trim()) errs.title = "Title is required.";
    if (form.sort_order && isNaN(Number(form.sort_order)))
      errs.sort_order = "Must be a number.";
    if (form.type === "video") {
      if (!form.video_url.trim()) {
        errs.video_url = "YouTube video URL is required.";
      } else if (!isValidYoutubeUrl(form.video_url.trim())) {
        errs.video_url = "Please enter a valid YouTube video URL.";
      }
    }
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormLoading(true);

    let finalImageUrl = form.image_url;

    if (form.type !== "video" && imageFile) {
      const formData = new FormData();
      formData.append("file", imageFile);
      const uploadRes = await uploadGalleryImage(formData);
      if (!uploadRes.ok) {
        setToast({ kind: "error", message: uploadRes.error || "Failed to upload image." });
        setFormLoading(false);
        return;
      }
      finalImageUrl = uploadRes.data as string;
    }

    const payload = {
      title: form.title,
      description: form.description || null,
      type: form.type || "image",
      image_url: form.type === "video" ? null : finalImageUrl || null,
      video_url: form.type === "video" ? form.video_url.trim() || null : form.video_url || null,
      sort_order: form.sort_order ? Number(form.sort_order) : null,
    };
    const res = editing
      ? await updateGalleryItem(editing.id, payload)
      : await createGalleryItem(payload);
    setFormLoading(false);
    if (res.ok) {
      setToast({ kind: "success", message: res.message || "Saved." });
      setFormOpen(false);
      if (imagePreview) URL.revokeObjectURL(imagePreview);
      setImagePreview(null);
      setImageFile(null);
      await load();
    } else {
      setToast({ kind: "error", message: res.error });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setToast({ kind: "error", message: "Image must be smaller than 5 MB." });
      return;
    }

    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!validTypes.includes(file.type)) {
      setToast({ kind: "error", message: "Image must be JPG, PNG, WEBP, or GIF." });
      return;
    }

    setImageFile(file);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(URL.createObjectURL(file));
  };

  const confirmDelete = async () => {
    if (!delTarget) return;
    setDelLoading(true);
    const res = await deleteGalleryItem(delTarget.id);
    setDelLoading(false);
    if (res.ok) {
      setToast({ kind: "success", message: res.message || "Deleted." });
      setDelTarget(null);
      await load();
    } else {
      setToast({ kind: "error", message: res.error });
    }
  };

  const filtered = React.useMemo(() => {
    if (!rows) return [];
    const q = filter.trim().toLowerCase();
    return rows.filter((r) => {
      if (typeFilter !== "all" && r.type !== typeFilter) return false;
      if (!q) return true;
      return (
        (r.title ?? "").toLowerCase().includes(q) ||
        (r.description ?? "").toLowerCase().includes(q)
      );
    });
  }, [rows, filter, typeFilter]);

  const totalCount = rows?.length ?? 0;

  const previewSrc = (r: GalleryItemRow) => {
    if (r.image_url) return r.image_url;
    if (r.type === "video" && r.video_url) return getYoutubeThumbnailUrl(r.video_url) ?? null;
    return null;
  };

  const content = (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-display font-bold text-navy-900">
            Gallery Items
          </h2>
          <p className="mt-0.5 text-xs text-gray-500 tabular-nums">
            {totalCount} {totalCount === 1 ? "item" : "items"} · Photos and videos showcased on the public gallery
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            options={[
              { value: "all", label: "All Types" },
              ...TYPE_OPTIONS,
            ]}
            className="sm:w-44"
          />
          <div className="w-full sm:w-72">
            <Input
              placeholder="Search gallery items…"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
          <Button type="button" onClick={openCreate} className="sm:w-auto">
            <Images size={16} className="-ml-1 mr-1.5" aria-hidden="true" />
            <span>Add Item</span>
          </Button>
        </div>
      </div>

      {loading ? (
        <Loading label="Loading gallery…" fullPage />
      ) : error ? (
        <ErrorState
          title="Unable to load gallery items"
          description="Please try again or reload the page."
          error={error}
          retry={() => void load()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Images size={32} aria-hidden="true" />}
          title={
            rows && rows.length > 0
              ? "No matching gallery items"
              : "No gallery items yet"
          }
          description={
            rows && rows.length > 0
              ? "Try adjusting your filters."
              : "Add event photos and videos to showcase student moments."
          }
          action={
            rows && rows.length > 0
              ? undefined
              : { label: "Add Gallery Item", onClick: openCreate }
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {filtered.map((row) => (
            <div
              key={row.id}
              className="group rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden transition-all duration-200 hover:border-gold-300 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 border-b border-gray-100">
                {previewSrc(row) ? (
                  <Image
                    src={previewSrc(row) as string}
                    alt={row.title || "Gallery preview"}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                    {row.type === "video" ? (
                      <Film size={36} aria-hidden="true" />
                    ) : (
                      <Camera size={36} aria-hidden="true" />
                    )}
                    <p className="mt-2 text-xs">No preview available</p>
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <Badge
                    variant={row.type === "video" ? "gold" : "navy"}
                    className="uppercase tracking-wider text-[10px] font-bold"
                  >
                    {row.type === "image" ? "photo" : (row.type || "photo")}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3 inline-flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => openEdit(row)}
                    aria-label="Edit"
                    className="p-2 rounded-lg bg-white/95 text-navy-800 shadow hover:bg-navy-800 hover:text-white transition-colors"
                  >
                    <Pencil size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDelTarget(row)}
                    aria-label="Delete"
                    className="p-2 rounded-lg bg-white/95 text-error-700 shadow hover:bg-error-600 hover:text-white transition-colors"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <h3 className="font-display font-bold text-navy-900 leading-tight line-clamp-1">
                    {row.title || <span className="text-gray-400">Untitled</span>}
                  </h3>
                  {typeof row.sort_order === "number" && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 tabular-nums flex-shrink-0">
                      #{row.sort_order}
                    </span>
                  )}
                </div>
                {row.description && (
                  <p className="text-sm text-gray-600 leading-snug line-clamp-2">
                    {row.description}
                  </p>
                )}
                <div className="mt-3 flex items-center justify-between text-[11px] text-gray-500">
                  <span className="tabular-nums">
                    {row.created_at
                      ? formatDate(new Date(row.created_at))
                      : "—"}
                  </span>
                  <div className="inline-flex items-center gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => openEdit(row)}
                      className={cn("text-navy-700 hover:bg-navy-50 h-7 px-2")}
                    >
                      <Pencil size={12} aria-hidden="true" />
                      <span className="ml-1 text-xs">Edit</span>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setDelTarget(row)}
                      className={cn("text-error-700 hover:bg-error-50 h-7 px-2")}
                    >
                      <Trash2 size={12} aria-hidden="true" />
                      <span className="ml-1 text-xs">Delete</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={formOpen}
        onClose={() => !formLoading && setFormOpen(false)}
        title={editing ? "Edit Gallery Item" : "Add Gallery Item"}
        size="lg"
      >
        <form onSubmit={submitForm} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <Input
                label="Title *"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="e.g. Drawing Competition Finals"
                error={formErrors.title}
                required
                autoFocus
              />
            </div>
            <div>
              <Select
                label="Type"
                value={form.type}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    type: e.target.value as "image" | "video" | "",
                  }))
                }
                options={TYPE_OPTIONS}
                placeholder="Photo (default)"
              />
            </div>
          </div>
          <Textarea
            label="Description"
            rows={3}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Short caption for the gallery item."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {form.type !== "video" && (
              <div className="sm:col-span-2 space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-navy-800">
                  Gallery Image
                </label>
                
                {imagePreview || form.image_url ? (
                  <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50 flex flex-col items-center p-3 gap-3">
                    <div className="relative aspect-video w-full max-w-sm rounded-lg overflow-hidden bg-navy-900/5">
                      <Image
                        src={imagePreview || form.image_url}
                        alt="Preview"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="flex flex-wrap justify-center items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        {imageFile ? "Change File" : "Replace Image"}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-error-600 hover:text-error-700 hover:bg-error-50"
                        onClick={() => {
                          setImageFile(null);
                          if (imagePreview) URL.revokeObjectURL(imagePreview);
                          setImagePreview(null);
                          setForm((f) => ({ ...f, image_url: "" }));
                          if (fileInputRef.current) fileInputRef.current.value = "";
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                    {imageFile && (
                      <span className="text-[11px] text-gray-500 font-medium truncate max-w-xs">
                        {imageFile.name} ({(imageFile.size / 1024 / 1024).toFixed(2)} MB)
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full sm:w-auto self-start bg-navy-50 hover:bg-navy-100 border-navy-200"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Camera size={16} className="-ml-1 mr-2" />
                      Upload Image
                    </Button>
                    <div className="text-[11px] text-gray-500 font-medium px-1">
                      JPG, PNG, WEBP, or GIF. Max 5MB.
                    </div>
                    
                    <div className="relative py-2">
                      <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-gray-200" />
                      </div>
                      <div className="relative flex justify-center">
                        <span className="bg-white px-2 text-[10px] uppercase tracking-wider font-bold text-gray-400">
                          Or paste URL
                        </span>
                      </div>
                    </div>

                    <Input
                      label=""
                      value={form.image_url}
                      onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
                      placeholder="https://… /images/…"
                    />
                  </div>
                )}
                
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
              </div>
            )}
            
            <Input
              label="Sort Order"
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm((f) => ({ ...f, sort_order: e.target.value }))}
              placeholder="1, 2, 3…"
              error={formErrors.sort_order}
            />
          </div>
          {form.type === "video" && (
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Film size={14} className="text-navy-700" aria-hidden="true" />
                  <label className="block text-xs font-bold uppercase tracking-wider text-navy-800">
                    YouTube Video URL
                  </label>
                </div>
                <a
                  href={DLS_YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 self-start sm:self-auto text-[11px] font-bold uppercase tracking-wider text-navy-700 hover:text-gold-600 transition-colors"
                >
                  <ExternalLink size={12} aria-hidden="true" />
                  View DLS NEXT GEN YouTube Channel
                </a>
              </div>
              <Input
                label=""
                value={form.video_url}
                onChange={(e) => setForm((f) => ({ ...f, video_url: e.target.value }))}
                placeholder="https://www.youtube.com/watch?v=VIDEO_ID  or  https://youtu.be/VIDEO_ID  or  https://www.youtube.com/shorts/VIDEO_ID"
                error={formErrors.video_url}
                required
              />
              <p className="text-[11px] leading-relaxed text-gray-500 font-medium">
                Accepts only individual YouTube video URLs from the official DLS NEXT GEN channel.
                The video URL is saved directly to the gallery record — no files are uploaded.
              </p>
              {form.video_url && isValidYoutubeUrl(form.video_url) && (
                <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                  <div className="relative aspect-video w-full">
                    <Image
                      src={getYoutubeThumbnailUrl(form.video_url) || "/images/gallery-placeholder-3.svg"}
                      alt="YouTube video preview"
                      fill
                      sizes="(max-width: 1024px) 100vw, 512px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-black/70 text-white shadow-lg">
                        <Film size={22} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setFormOpen(false)}
              disabled={formLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={formLoading}>
              {formLoading ? (
                <>
                  <Spinner size="sm" />
                  <span className="ml-2">Saving…</span>
                </>
              ) : editing ? (
                "Save Changes"
              ) : (
                "Add Item"
              )}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!delTarget}
        onClose={() => !delLoading && setDelTarget(null)}
        onConfirm={() => void confirmDelete()}
        title="Delete this gallery item?"
        description={
          delTarget
            ? `You are about to permanently delete "${
                delTarget.title || "Untitled"
              }" from the gallery.`
            : undefined
        }
        confirmLabel="Delete Item"
        isLoading={delLoading}
      />

      <ToastHost toast={toast} />
    </>
  );

  return <div className="w-full">{content}</div>;
}
