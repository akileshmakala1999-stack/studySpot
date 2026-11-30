"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  MapPin,
  Eye,
  Edit,
  Trash2,
  CheckCircle2,
  Clock,
  XCircle,
  Search,
  Filter,
  PlusCircle,
  ExternalLink,
  Sparkles,
  Check,
  AlertTriangle
} from "lucide-react";
import { HostListingSubmission, SpaceCategory } from "@/types";
import { MotionButton } from "@/components/ui/button";

interface DashboardListingsProps {
  listings: HostListingSubmission[];
  onUpdateStatus: (id: string, newStatus: "pending_approval" | "approved" | "rejected") => void;
  onDeleteListing: (id: string) => void;
  onEditListing: (updated: HostListingSubmission) => void;
  onAddNewSpace: () => void;
  compact?: boolean;
}

export function DashboardListings({
  listings,
  onUpdateStatus,
  onDeleteListing,
  onEditListing,
  onAddNewSpace,
  compact = false,
}: DashboardListingsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  // Edit Modal State
  const [editingListing, setEditingListing] = useState<HostListingSubmission | null>(null);
  const [viewingListing, setViewingListing] = useState<HostListingSubmission | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Filter listings
  const filteredListings = listings.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.referenceCode.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "All" || l.category === selectedCategory;
    const matchesStatus = selectedStatus === "All" || l.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: HostListingSubmission["status"]) => {
    switch (status) {
      case "approved":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/40 text-[11px] font-semibold">
            <CheckCircle2 className="w-3 h-3" /> Approved
          </span>
        );
      case "pending_approval":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#C8A07E]/20 text-[#C8A07E] border border-[#C8A07E]/40 text-[11px] font-semibold">
            <Clock className="w-3 h-3" /> Pending Review
          </span>
        );
      case "rejected":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-[11px] font-semibold">
            <XCircle className="w-3 h-3" /> Rejected
          </span>
        );
    }
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingListing) {
      onEditListing(editingListing);
      setEditingListing(null);
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header and Controls */}
      {!compact && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              My Space Listings ({listings.length})
            </h2>
            <p className="text-xs sm:text-sm text-[#B8B3A8]">
              Manage published venues, inspect approval status, and update desk availability.
            </p>
          </div>

          <button
            type="button"
            onClick={onAddNewSpace}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C8A07E] text-[#0B0F0E] font-semibold text-xs hover:bg-[#d8b08e] transition-colors cursor-pointer self-start sm:self-auto shadow-md"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Space Listing</span>
          </button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3.5 rounded-2xl glass-card border border-white/10">
        {/* Search */}
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 text-[#C8A07E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by space name, area, or reference..."
            className="glass-input w-full h-10 rounded-xl pl-10 pr-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E]"
          />
        </div>

        {/* Category Filter */}
        <div className="sm:col-span-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="glass-input w-full h-10 py-0 leading-[40px] rounded-xl px-3 text-xs text-white focus:outline-none focus:border-[#C8A07E] appearance-none cursor-pointer bg-zinc-950/90"
          >
            <option value="All" className="bg-[#111614] text-white">All Categories</option>
            <option value="Library" className="bg-[#111614] text-white">Library</option>
            <option value="Café" className="bg-[#111614] text-white">Café</option>
            <option value="Coworking" className="bg-[#111614] text-white">Coworking</option>
            <option value="Public Lounge" className="bg-[#111614] text-white">Public Lounge</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="sm:col-span-3">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="glass-input w-full h-10 py-0 leading-[40px] rounded-xl px-3 text-xs text-white focus:outline-none focus:border-[#C8A07E] appearance-none cursor-pointer bg-zinc-950/90"
          >
            <option value="All" className="bg-[#111614] text-white">All Approval Statuses</option>
            <option value="approved" className="bg-[#111614] text-white">Approved</option>
            <option value="pending_approval" className="bg-[#111614] text-white">Pending Approval</option>
            <option value="rejected" className="bg-[#111614] text-white">Rejected</option>
          </select>
        </div>
      </div>

      {/* Listings Table / Cards */}
      {filteredListings.length > 0 ? (
        <div className="space-y-4">
          {/* Desktop Table View */}
          <div className="hidden md:block rounded-3xl glass-card border border-white/10 overflow-x-auto shadow-xl">
            <table className={`w-full text-left text-xs text-[#B8B3A8] ${compact ? "" : "min-w-[720px]"}`}>
              <thead className="bg-white/[0.03] text-[11px] font-semibold uppercase tracking-wider text-[#746F66] border-b border-white/10">
                <tr>
                  <th className="py-3 px-3">Study Space</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Hourly Rate</th>
                  {!compact && <th className="py-3 px-3">Available Seats</th>}
                  <th className="py-3 px-3">Status</th>
                  {!compact && <th className="py-3 px-3 text-center">Simulate Status</th>}
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredListings.map((listing) => {
                  const coverPhoto = listing.photos.find((p) => p.isCover) || listing.photos[0];

                  return (
                    <tr key={listing.id} className="hover:bg-white/[0.02] transition-colors">
                      {/* Space Name & Location */}
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={coverPhoto?.dataUrl || "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80"}
                            alt={listing.name}
                            className="w-10 h-10 rounded-xl object-cover shrink-0 border border-white/10"
                          />
                          <div className="min-w-0">
                            <span className="font-bold text-white text-xs sm:text-sm block truncate max-w-[170px]">
                              {listing.name}
                            </span>
                            <span className="text-[10px] text-[#746F66] flex items-center gap-1 mt-0.5">
                              <MapPin className="w-2.5 h-2.5 text-[#C8A07E]" />
                              {listing.neighborhood}, {listing.city}
                            </span>
                            <span className="text-[9px] text-[#746F66] font-mono block">
                              Ref: {listing.referenceCode}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3 px-3 text-white font-medium whitespace-nowrap">
                        {listing.category}
                      </td>

                      {/* Rate */}
                      <td className="py-3 px-3 font-bold text-[#C8A07E] whitespace-nowrap">
                        {listing.hourlyRate === 0 ? "Free" : `₹${listing.hourlyRate}/hr`}
                      </td>

                      {/* Seats (Full mode only) */}
                      {!compact && (
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="text-white font-semibold">{listing.availableSeats}</span>
                          <span className="text-[#746F66]"> / {listing.totalSeats}</span>
                        </td>
                      )}

                      {/* Status */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        {getStatusBadge(listing.status)}
                      </td>

                      {/* Status Simulation Controls (Full mode only) */}
                      {!compact && (
                        <td className="py-3 px-3 text-center whitespace-nowrap">
                          <div className="inline-flex items-center p-1 rounded-xl bg-white/5 border border-white/10 gap-1 text-[10px]">
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(listing.id, "approved")}
                              className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                                listing.status === "approved"
                                  ? "bg-[#6C8B7F] text-white font-bold"
                                  : "text-[#746F66] hover:text-white"
                              }`}
                              title="Simulate Approval"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(listing.id, "pending_approval")}
                              className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                                listing.status === "pending_approval"
                                  ? "bg-[#C8A07E] text-[#0B0F0E] font-bold"
                                  : "text-[#746F66] hover:text-white"
                              }`}
                              title="Simulate Pending"
                            >
                              Pending
                            </button>
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(listing.id, "rejected")}
                              className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                                listing.status === "rejected"
                                  ? "bg-red-500 text-white font-bold"
                                  : "text-[#746F66] hover:text-white"
                              }`}
                              title="Simulate Rejection"
                            >
                              Reject
                            </button>
                          </div>
                        </td>
                      )}

                      {/* Action Buttons */}
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => setViewingListing(listing)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#B8B3A8] hover:text-white transition-colors cursor-pointer"
                            title="Preview Listing"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingListing(listing)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#C8A07E] hover:text-white transition-colors cursor-pointer"
                            title="Edit Listing"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          {!compact && (
                            <button
                              type="button"
                              onClick={() => setDeletingId(listing.id)}
                              className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-[#746F66] hover:text-red-400 transition-colors cursor-pointer"
                              title="Delete Listing"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Stack */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {filteredListings.map((listing) => {
              const coverPhoto = listing.photos.find((p) => p.isCover) || listing.photos[0];

              return (
                <div
                  key={listing.id}
                  className="p-4 rounded-3xl glass-card border border-white/10 shadow-xl space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={coverPhoto?.dataUrl || "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80"}
                      alt={listing.name}
                      className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-white/10"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-white text-sm truncate">{listing.name}</span>
                        {getStatusBadge(listing.status)}
                      </div>
                      <span className="text-xs text-[#C8A07E] font-medium block mt-0.5">
                        {listing.category} • {listing.hourlyRate === 0 ? "Free" : `₹${listing.hourlyRate}/hr`}
                      </span>
                      <span className="text-[11px] text-[#746F66] block">
                        {listing.neighborhood}, {listing.city}
                      </span>
                    </div>
                  </div>

                  {/* Status Toggle & Actions */}
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2">
                    {/* Status simulation */}
                    <div className="flex items-center gap-1 text-[10px]">
                      <span className="text-[#746F66]">Status:</span>
                      <select
                        value={listing.status}
                        onChange={(e) => onUpdateStatus(listing.id, e.target.value as any)}
                        className="glass-input rounded-lg px-2 py-1 text-[10px] text-white bg-zinc-950/90"
                      >
                        <option value="approved">Approved</option>
                        <option value="pending_approval">Pending</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setViewingListing(listing)}
                        className="p-1.5 rounded-lg bg-white/5 text-[#B8B3A8] hover:text-white"
                        title="View"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingListing(listing)}
                        className="p-1.5 rounded-lg bg-white/5 text-[#C8A07E] hover:text-white"
                        title="Edit"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingId(listing.id)}
                        className="p-1.5 rounded-lg bg-white/5 text-red-400 hover:text-red-300"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="p-10 sm:p-14 rounded-3xl glass-card border border-white/10 text-center space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center mx-auto">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">No Listings Found</h3>
          <p className="text-xs text-[#B8B3A8]">
            {searchQuery || selectedCategory !== "All" || selectedStatus !== "All"
              ? "No space listings matched your filter query. Try resetting your search."
              : "You have not listed any study spaces yet. Add your first venue to start receiving desk bookings."}
          </p>
          <button
            type="button"
            onClick={onAddNewSpace}
            className="px-4 py-2.5 rounded-xl bg-[#C8A07E] text-[#0B0F0E] font-semibold text-xs hover:bg-[#d8b08e] transition-colors"
          >
            Create Space Listing
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingId && (
        <div
          onClick={() => setDeletingId(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-listing-title"
            className="bg-[#111614] rounded-3xl p-6 max-w-sm w-full border border-red-500/30 space-y-4 shadow-2xl text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-red-500/15 text-red-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 id="delete-listing-title" className="text-lg font-bold text-white">Delete Space Listing?</h3>
            <p className="text-xs text-[#B8B3A8]">
              Are you sure you want to remove this space listing? This action cannot be undone in demo local storage.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeletingId(null)}
                className="py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteListing(deletingId);
                  setDeletingId(null);
                }}
                className="py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-xs font-semibold text-white shadow-lg"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Edit Modal */}
      {editingListing && (
        <div
          onClick={() => setEditingListing(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-listing-title"
            className="bg-[#111614] rounded-3xl p-6 sm:p-7 max-w-lg w-full border border-white/20 space-y-4 shadow-2xl text-left my-auto"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Edit className="w-4 h-4 text-[#C8A07E]" />
                <h3 id="edit-listing-title" className="text-base font-bold text-white">Quick Edit Listing</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingListing(null)}
                className="text-[#746F66] hover:text-white text-xs"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[#B8B3A8] font-semibold block mb-1">Space Name</label>
                <input
                  type="text"
                  value={editingListing.name}
                  onChange={(e) => setEditingListing({ ...editingListing, name: e.target.value })}
                  className="glass-input w-full h-10 rounded-xl px-3 text-white text-xs focus:border-[#C8A07E]"
                  required
                />
              </div>

              <div>
                <label className="text-[#B8B3A8] font-semibold block mb-1">Tagline</label>
                <input
                  type="text"
                  value={editingListing.tagline}
                  onChange={(e) => setEditingListing({ ...editingListing, tagline: e.target.value })}
                  className="glass-input w-full h-10 rounded-xl px-3 text-white text-xs focus:border-[#C8A07E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#B8B3A8] font-semibold block mb-1">Hourly Rate (₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={editingListing.hourlyRate}
                    onChange={(e) => setEditingListing({ ...editingListing, hourlyRate: Number(e.target.value) })}
                    className="glass-input w-full h-10 rounded-xl px-3 text-white text-xs focus:border-[#C8A07E]"
                  />
                </div>
                <div>
                  <label className="text-[#B8B3A8] font-semibold block mb-1">Bookable Desks</label>
                  <input
                    type="number"
                    min={1}
                    max={editingListing.totalSeats}
                    value={editingListing.availableSeats}
                    onChange={(e) => setEditingListing({ ...editingListing, availableSeats: Number(e.target.value) })}
                    className="glass-input w-full h-10 rounded-xl px-3 text-white text-xs focus:border-[#C8A07E]"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => setEditingListing(null)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#C8A07E] text-[#0B0F0E] text-xs font-semibold hover:bg-[#d8b08e] shadow-md"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* View Details Preview Modal */}
      {viewingListing && (
        <div
          onClick={() => setViewingListing(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="view-listing-title"
            className="bg-[#111614] rounded-3xl p-6 max-w-lg w-full border border-[#C8A07E]/30 space-y-4 shadow-2xl text-left my-auto"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <span className="text-[10px] text-[#746F66] uppercase block font-semibold">Ref: {viewingListing.referenceCode}</span>
                <h3 id="view-listing-title" className="text-lg font-bold text-white">{viewingListing.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingListing(null)}
                className="p-1 rounded-lg text-[#746F66] hover:text-white"
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#B8B3A8] leading-relaxed">
              {viewingListing.description}
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs text-[#B8B3A8] bg-white/[0.03] p-3 rounded-2xl border border-white/5">
              <div><strong className="text-white">Category:</strong> {viewingListing.category}</div>
              <div><strong className="text-white">Acoustic:</strong> {viewingListing.noiseLevel}</div>
              <div><strong className="text-white">Rate:</strong> ₹{viewingListing.hourlyRate}/hr</div>
              <div><strong className="text-white">Wi-Fi:</strong> {viewingListing.wifiSpeedMbps} Mbps</div>
              <div><strong className="text-white">Hours:</strong> {viewingListing.openingTime} – {viewingListing.closingTime}</div>
              <div><strong className="text-white">Seats:</strong> {viewingListing.availableSeats} of {viewingListing.totalSeats}</div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setViewingListing(null)}
                className="px-4 py-2 rounded-xl bg-white/5 text-xs text-white"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
