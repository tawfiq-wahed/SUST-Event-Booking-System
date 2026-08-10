import auditoriumData from "../data/auditoriumData";

const STORAGE_KEY = "venues";

export const getVenues = () => {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    );

    if (Array.isArray(stored)) {
      return stored;
    }
  } catch {
    // ignore
  }

  // First time: use your real auditorium data
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(auditoriumData)
  );

  return auditoriumData;
};

export const saveVenues = (venues) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(venues)
  );

  window.dispatchEvent(
    new Event("venuesUpdated")
  );
};

export const addVenue = (venue) => {
  const venues = getVenues();

  const newVenue = {
    ...venue,
    id: Date.now(),
  };

  saveVenues([...venues, newVenue]);

  return newVenue;
};

export const updateVenue = (id, updatedVenue) => {
  const venues = getVenues();

  const updated = venues.map((venue) =>
    Number(venue.id) === Number(id)
      ? {
          ...venue,
          ...updatedVenue,
          id: venue.id,
        }
      : venue
  );

  saveVenues(updated);

  return updated;
};

export const deleteVenue = (id) => {
  const venues = getVenues();

  const updated = venues.filter(
    (venue) =>
      Number(venue.id) !== Number(id)
  );

  saveVenues(updated);

  return updated;
};