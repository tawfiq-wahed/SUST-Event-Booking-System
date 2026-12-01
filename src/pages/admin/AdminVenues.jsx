import { useEffect, useState } from "react";
<<<<<<< HEAD
<<<<<<< HEAD
=======
import { createVenue, deleteVenueApi, fetchVenues, getErrorMessage, updateVenueApi, toMediaUrl } from "../../api/client";
>>>>>>> origin/master
=======
import { createVenue, deleteVenueApi, fetchVenues, getErrorMessage, updateVenueApi, toMediaUrl } from "../../api/client";
>>>>>>> 94515b4 (full backend)

import {
  Building2,
  Users,
  MapPin,
  Pencil,
  Trash2,
  Plus,
  X,
  Save,
} from "lucide-react";

<<<<<<< HEAD
<<<<<<< HEAD
import {
  getVenues,
  addVenue,
  updateVenue,
  deleteVenue,
} from "../../utils/venueStorage";

=======
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
const emptyForm = {
  name: "",
  capacity: "",
  location: "",
<<<<<<< HEAD
<<<<<<< HEAD
  image: "",
=======
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  facilities: "",
  availability: "Available",
};

const AdminVenues = () => {
  const [venues, setVenues] = useState([]);
  const [showModal, setShowModal] =
    useState(false);

  const [editingVenue, setEditingVenue] =
    useState(null);

  const [formData, setFormData] =
    useState(emptyForm);

<<<<<<< HEAD
<<<<<<< HEAD
  // =========================================
  // LOAD
  // =========================================

  const loadVenues = () => {
    setVenues(getVenues());
  };

  useEffect(() => {
    loadVenues();

    const handleUpdate = () => {
      loadVenues();
    };

    const handleStorage = (event) => {
      if (event.key === "venues") {
        loadVenues();
      }
    };

    window.addEventListener(
      "venuesUpdated",
      handleUpdate
    );

    window.addEventListener(
      "storage",
      handleStorage
    );

    return () => {
      window.removeEventListener(
        "venuesUpdated",
        handleUpdate
      );

      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, []);
=======
=======
>>>>>>> 94515b4 (full backend)
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const loadVenues = async () => {
    try { setVenues(await fetchVenues()); setError(""); }
    catch (err) { setError(getErrorMessage(err)); }
  };
  useEffect(() => { loadVenues(); }, []);
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)

  // =========================================
  // INPUT
  // =========================================

  const handleChange = (event) => {
    const { name, value } =
      event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =========================================
  // OPEN ADD
  // =========================================

  const handleAdd = () => {
    setEditingVenue(null);

    setFormData(emptyForm);

    setShowModal(true);
  };

  // =========================================
  // OPEN EDIT
  // =========================================

  const handleEdit = (venue) => {
    setEditingVenue(venue);

    setFormData({
      name: venue.name || "",
      capacity: venue.capacity || "",
      location: venue.location || "",
<<<<<<< HEAD
<<<<<<< HEAD
      image: venue.image || "",
=======
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
      facilities:
        Array.isArray(venue.facilities)
          ? venue.facilities.join(", ")
          : "",
      availability:
        venue.availability ||
        "Available",
    });

    setShowModal(true);
  };

<<<<<<< HEAD
<<<<<<< HEAD
  // =========================================
  // SAVE
  // =========================================

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert("Venue name is required.");
      return;
    }

    if (
      !formData.capacity ||
      Number(formData.capacity) <= 0
    ) {
      alert("Enter a valid capacity.");
      return;
    }

    if (!formData.location.trim()) {
      alert("Location is required.");
      return;
    }

    const venueData = {
      name: formData.name.trim(),

      capacity:
        Number(formData.capacity),

      location:
        formData.location.trim(),

      image:
        formData.image.trim() ||
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",

      facilities:
        formData.facilities
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),

      availability:
        formData.availability,
    };

    if (editingVenue) {
      updateVenue(
        editingVenue.id,
        venueData
      );
    } else {
      addVenue(venueData);
    }

    loadVenues();

    setShowModal(false);
    setEditingVenue(null);
    setFormData(emptyForm);
=======
=======
>>>>>>> 94515b4 (full backend)
  const handleSave = async () => {
    if (!formData.name.trim() || !formData.capacity || Number(formData.capacity) <= 0 || !formData.location.trim()) {
      setError("Enter a venue name, valid capacity, and location.");
      return;
    }
    const venueData = {
      name: formData.name.trim(), capacity: Number(formData.capacity), location: formData.location.trim(),
      facilities: formData.facilities.split(",").map((item) => item.trim()).filter(Boolean),
      availability: formData.availability,
    };
    setSaving(true); setError("");
    try {
      if (editingVenue) await updateVenueApi(editingVenue.id, venueData);
      else await createVenue(venueData);
      await loadVenues();
      setShowModal(false); setEditingVenue(null); setFormData(emptyForm);
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setSaving(false); }
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  };

  // =========================================
  // DELETE
  // =========================================

<<<<<<< HEAD
<<<<<<< HEAD
  const handleDelete = (venue) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${venue.name}"?`
    );

    if (!confirmed) return;

    deleteVenue(venue.id);

    loadVenues();
=======
=======
>>>>>>> 94515b4 (full backend)
  const handleDelete = async (venue) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${venue.name}"?`);
    if (!confirmed) return;
    try { await deleteVenueApi(venue.id); await loadVenues(); }
    catch (err) { setError(getErrorMessage(err)); }
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
  };

  // =========================================
  // UI
  // =========================================

  return (
    <div className="space-y-8">

<<<<<<< HEAD
<<<<<<< HEAD
=======
      {error && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
>>>>>>> origin/master
=======
      {error && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
>>>>>>> 94515b4 (full backend)
      {/* HEADER */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
            Administration
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Venues
          </h1>

          <p className="mt-2 text-gray-600">
            Add, edit and manage university
            event venues.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
        >
          <Plus size={18} />
          Add New Venue
        </button>

      </div>

      {/* VENUE COUNT */}

      <div className="rounded-2xl bg-green-50 p-5">

        <div className="flex items-center gap-3">

          <Building2
            size={22}
            className="text-green-800"
          />

          <div>
            <p className="text-sm text-green-700">
              Total Venues
            </p>

            <p className="text-2xl font-bold text-green-900">
              {venues.length}
            </p>
          </div>

        </div>

      </div>

      {/* VENUES */}

      {venues.length === 0 ? (

        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">

          <Building2
            size={40}
            className="mx-auto text-gray-300"
          />

          <h2 className="mt-4 text-lg font-semibold text-gray-800">
            No venues available
          </h2>

          <button
            type="button"
            onClick={handleAdd}
            className="mt-5 rounded-xl bg-green-800 px-5 py-3 text-sm font-semibold text-white"
          >
            Add First Venue
          </button>

        </div>

      ) : (

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {venues.map((venue) => (

            <div
              key={venue.id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm"
            >

              {/* IMAGE */}

              <div className="relative h-48 bg-gray-100">

                <img
<<<<<<< HEAD
<<<<<<< HEAD
                  src={venue.image}
=======
                  src={toMediaUrl(venue.image)}
>>>>>>> origin/master
=======
                  src={toMediaUrl(venue.image)}
>>>>>>> 94515b4 (full backend)
                  alt={venue.name}
                  className="h-full w-full object-cover"
                />

                <span className="absolute right-3 top-3 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white">
                  {venue.availability ||
                    "Available"}
                </span>

              </div>

              {/* CONTENT */}

              <div className="p-5">

                <div className="flex items-start justify-between gap-3">

                  <h2 className="text-xl font-bold text-gray-900">
                    {venue.name}
                  </h2>

                  <span className="rounded-lg bg-green-50 p-2">
                    <Building2
                      size={18}
                      className="text-green-800"
                    />
                  </span>

                </div>

                <div className="mt-3 space-y-2 text-sm text-gray-600">

                  <div className="flex items-center gap-2">
                    <MapPin size={15} />
                    {venue.location}
                  </div>

                  <div className="flex items-center gap-2">
                    <Users size={15} />
                    Capacity: {venue.capacity}
                  </div>

                </div>

                {/* FACILITIES */}

                <div className="mt-4 flex flex-wrap gap-2">

                  {venue.facilities?.map(
                    (facility) => (
                      <span
                        key={facility}
                        className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs text-gray-700"
                      >
                        {facility}
                      </span>
                    )
                  )}

                </div>

                {/* ACTIONS */}

                <div className="mt-5 flex gap-2 border-t border-gray-100 pt-4">

                  <button
                    type="button"
                    onClick={() =>
                      handleEdit(venue)
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleDelete(venue)
                    }
                    className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

      {/* =====================================
          ADD / EDIT MODAL
      ===================================== */}

      {showModal && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() =>
            setShowModal(false)
          }
        >

          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

<<<<<<< HEAD
<<<<<<< HEAD
            {/* HEADER */}
=======
            {error && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
      {/* HEADER */}
>>>>>>> origin/master
=======
            {error && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</div>}
      {/* HEADER */}
>>>>>>> 94515b4 (full backend)

            <div className="flex items-start justify-between border-b border-gray-200 p-6">

              <div>

                <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
                  Venue Management
                </p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {editingVenue
                    ? "Edit Venue"
                    : "Add New Venue"}
                </h2>

              </div>

              <button
                type="button"
                onClick={() =>
                  setShowModal(false)
                }
                className="rounded-xl p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={21} />
              </button>

            </div>

            {/* FORM */}

            <div className="space-y-5 p-6">

              {/* NAME */}

              <div>

                <label className="text-sm font-semibold text-gray-700">
                  Venue Name
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. New Auditorium"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />

              </div>

              {/* CAPACITY */}

              <div>

                <label className="text-sm font-semibold text-gray-700">
                  Capacity
                </label>

                <input
                  type="number"
                  name="capacity"
                  min="1"
                  value={formData.capacity}
                  onChange={handleChange}
                  placeholder="e.g. 500"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />

              </div>

              {/* LOCATION */}

              <div>

                <label className="text-sm font-semibold text-gray-700">
                  Location
                </label>

                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Academic Building B"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />

              </div>

<<<<<<< HEAD
<<<<<<< HEAD
              {/* IMAGE */}

              <div>

                <label className="text-sm font-semibold text-gray-700">
                  Image URL
                </label>

                <input
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />

                <p className="mt-1 text-xs text-gray-400">
                  Leave empty to use the default image.
                </p>

=======
              {/* The original venue pictures are fixed and cannot be edited here. */}
              <div className="rounded-xl border border-green-100 bg-green-50 p-3 text-sm text-green-800">
                Original SUST venue pictures are fixed and will remain unchanged.
>>>>>>> origin/master
=======
              {/* The original venue pictures are fixed and cannot be edited here. */}
              <div className="rounded-xl border border-green-100 bg-green-50 p-3 text-sm text-green-800">
                Original SUST venue pictures are fixed and will remain unchanged.
>>>>>>> 94515b4 (full backend)
              </div>

              {/* FACILITIES */}

              <div>

                <label className="text-sm font-semibold text-gray-700">
                  Facilities
                </label>

                <input
                  name="facilities"
                  value={formData.facilities}
                  onChange={handleChange}
                  placeholder="Projector, AC, Sound System"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />

                <p className="mt-1 text-xs text-gray-400">
                  Separate facilities using commas.
                </p>

              </div>

              {/* AVAILABILITY */}

              <div>

                <label className="text-sm font-semibold text-gray-700">
                  Availability
                </label>

                <select
                  name="availability"
                  value={
                    formData.availability
                  }
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                >
                  <option value="Available">
                    Available
                  </option>

                  <option value="Unavailable">
                    Unavailable
                  </option>
                </select>

              </div>

            </div>

            {/* FOOTER */}

            <div className="flex justify-end gap-3 border-t border-gray-200 p-6">

              <button
                type="button"
                onClick={() =>
                  setShowModal(false)
                }
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
<<<<<<< HEAD
<<<<<<< HEAD
                className="inline-flex items-center gap-2 rounded-xl bg-green-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-900"
              >
                <Save size={17} />

                {editingVenue
                  ? "Save Changes"
                  : "Add Venue"}
=======
=======
>>>>>>> 94515b4 (full backend)
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-green-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />

                {saving ? "Saving…" : editingVenue ? "Save Changes" : "Add Venue"}
<<<<<<< HEAD
>>>>>>> origin/master
=======
>>>>>>> 94515b4 (full backend)
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default AdminVenues;