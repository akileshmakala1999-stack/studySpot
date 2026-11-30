"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Trash2, Star, AlertCircle, Sparkles, Upload, FileCheck, Check } from "lucide-react";
import { HostListingForm, HostUploadedPhoto } from "@/types";

interface StepPhotosProps {
  data: HostListingForm;
  onChange: (updated: Partial<HostListingForm>) => void;
  errors: Record<string, string>;
}

const SAMPLE_PRESET_PHOTOS: { name: string; url: string }[] = [
  {
    name: "Biophilic Library Reading Hall",
    url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Architectural Work Lounge",
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Pour-Over Coffee Studio",
    url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Silent Pods & Standing Desks",
    url: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
  },
];

export function StepPhotos({ data, onChange, errors }: StepPhotosProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);

  const processFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setPhotoError(null);

    const newPhotos: HostUploadedPhoto[] = [];
    const maxSizeBytes = 5 * 1024 * 1024; // 5MB limit
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

    Array.from(files).forEach((file) => {
      if (!validTypes.includes(file.type)) {
        setPhotoError(`Invalid format: ${file.name}. Only JPEG, PNG, and WEBP formats are accepted.`);
        return;
      }
      if (file.size > maxSizeBytes) {
        setPhotoError(`File too large: ${file.name} (${(file.size / 1024 / 1024).toFixed(1)}MB). Max size is 5MB.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const rawDataUrl = e.target?.result as string;
        if (!rawDataUrl) return;

        // Downscale and compress image to prevent localStorage quota exhaustion
        const img = new Image();
        img.onload = () => {
          const maxDimension = 1200;
          let { width, height } = img;
          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.82);
            const photo: HostUploadedPhoto = {
              id: `photo-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
              name: file.name,
              size: Math.round(compressedDataUrl.length * 0.75),
              dataUrl: compressedDataUrl,
              isCover: data.photos.length === 0,
            };
            onChange({ photos: [...data.photos, photo] });
          } else {
            const photo: HostUploadedPhoto = {
              id: `photo-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
              name: file.name,
              size: file.size,
              dataUrl: rawDataUrl,
              isCover: data.photos.length === 0,
            };
            onChange({ photos: [...data.photos, photo] });
          }
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleRemovePhoto = (id: string) => {
    const remaining = data.photos.filter((p) => p.id !== id);
    if (remaining.length > 0 && !remaining.some((p) => p.isCover)) {
      remaining[0].isCover = true;
    }
    onChange({ photos: remaining });
  };

  const handleSetCoverPhoto = (id: string) => {
    const updated = data.photos.map((p) => ({
      ...p,
      isCover: p.id === id,
    }));
    onChange({ photos: updated });
  };

  const handleAddPresetPhoto = (preset: typeof SAMPLE_PRESET_PHOTOS[0]) => {
    // Avoid duplicate
    if (data.photos.some((p) => p.dataUrl === preset.url)) return;

    const newPhoto: HostUploadedPhoto = {
      id: `photo-preset-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name: preset.name,
      size: 500 * 1024,
      dataUrl: preset.url,
      isCover: data.photos.length === 0,
    };
    onChange({ photos: [...data.photos, newPhoto] });
  };

  return (
    <div className="space-y-6 text-left">
      {/* Step Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
          <ImagePlus className="w-3.5 h-3.5" />
          <span>Step 3 of 5</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
          Workspace Photography & Gallery
        </h2>
        <p className="text-xs sm:text-sm text-[#B8B3A8] mt-1">
          Add high-resolution photographs showcasing your tables, lighting, natural greenery, and silent focus areas.
        </p>
      </div>

      {/* Validation or Size Errors */}
      {(errors.photos || photoError) && (
        <div className="p-3.5 rounded-2xl bg-red-500/15 border border-red-500/30 text-xs text-red-300 flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{photoError || errors.photos}</span>
        </div>
      )}

      {/* Upload Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all cursor-pointer relative overflow-hidden group ${
          dragActive
            ? "border-[#C8A07E] bg-[#C8A07E]/10"
            : "border-white/15 bg-white/[0.02] hover:border-[#C8A07E]/50 hover:bg-white/[0.04]"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/png, image/jpeg, image/webp"
          onChange={(e) => processFiles(e.target.files)}
          className="hidden"
        />

        <div className="w-14 h-14 rounded-2xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
          <Upload className="w-6 h-6" />
        </div>

        <h3 className="text-base font-bold text-white mb-1">
          Upload Workspace Photographs
        </h3>
        <p className="text-xs text-[#B8B3A8] max-w-sm mx-auto mb-3 leading-relaxed">
          Drag and drop local image files here, or <span className="text-[#C8A07E] underline">browse your device</span>.
        </p>
        <span className="text-[11px] text-[#746F66]">
          Supports JPEG, PNG, WEBP • Max 5MB per image • Client-side preview only
        </span>
      </div>

      {/* Curated Sample Architecture Presets (1-Click) */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between text-xs text-[#B8B3A8]">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#C8A07E]">
            <Sparkles className="w-3.5 h-3.5" /> Or select curated architecture samples:
          </span>
          <span className="text-[10px] text-[#746F66]">1-Click Demo Presets</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {SAMPLE_PRESET_PHOTOS.map((preset) => {
            const isAlreadyAdded = data.photos.some((p) => p.dataUrl === preset.url);

            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => handleAddPresetPhoto(preset)}
                className={`p-2 rounded-xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                  isAlreadyAdded
                    ? "bg-[#6C8B7F]/15 border-[#6C8B7F]/40 text-white"
                    : "bg-white/[0.03] border-white/10 hover:border-white/20 text-[#B8B3A8] hover:text-white"
                }`}
              >
                <img
                  src={preset.url}
                  alt={preset.name}
                  className="w-10 h-10 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold truncate text-white">{preset.name}</span>
                  <span className="block text-[9px] text-[#746F66]">
                    {isAlreadyAdded ? "✓ Added" : "+ Add preset"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Photos Gallery Grid */}
      {data.photos.length > 0 && (
        <div className="space-y-3 pt-3 border-t border-white/5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8]">
              Selected Photos ({data.photos.length})
            </span>
            <span className="text-[11px] text-[#746F66]">
              Click star to designate Primary Cover
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {data.photos.map((photo) => (
              <div
                key={photo.id}
                className={`relative group rounded-2xl overflow-hidden border transition-all ${
                  photo.isCover
                    ? "border-[#C8A07E] shadow-[0_0_15px_rgba(200,160,126,0.3)]"
                    : "border-white/10 hover:border-white/30"
                }`}
              >
                <div className="aspect-[4/3] bg-black/40 relative">
                  <img
                    src={photo.dataUrl}
                    alt={photo.name}
                    className="w-full h-full object-cover"
                  />

                  {/* Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

                  {/* Cover Photo Badge */}
                  {photo.isCover && (
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#C8A07E] text-[#0B0F0E] text-[10px] font-bold shadow-md">
                      Primary Cover
                    </div>
                  )}

                  {/* Top Right Actions */}
                  <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                    {!photo.isCover && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSetCoverPhoto(photo.id);
                        }}
                        className="p-1.5 rounded-lg bg-black/60 hover:bg-[#C8A07E] text-white hover:text-[#0B0F0E] transition-colors cursor-pointer"
                        title="Set as Primary Cover Photo"
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemovePhoto(photo.id);
                      }}
                      className="p-1.5 rounded-lg bg-black/60 hover:bg-red-500 text-white transition-colors cursor-pointer"
                      title="Remove Photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Photo Title & Size */}
                  <div className="absolute bottom-2 left-2 right-2 min-w-0">
                    <span className="block text-[11px] font-medium text-white truncate drop-shadow-sm">
                      {photo.name}
                    </span>
                    <span className="block text-[9px] text-[#B8B3A8]">
                      {(photo.size / 1024).toFixed(0)} KB
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
