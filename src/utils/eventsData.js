// src/data/eventsData.js

const eventsData = [
  {
    id: 1,

    // Event information
    title: "SUST Software Engineering Fest",
    category: "Competition",
    date: "2026-08-20",
    time: "10:00 AM - 04:00 PM",

    // Venue
    location: "SUST Central Auditorium",

    // Organizer is NOT the user's name
    organizer: "SWE Club",

    description:
      "A campus-wide software engineering event featuring programming competitions, workshops, and technical activities.",

    // Dummy event poster
    image: "/images/events/swe-fest.jpg",

    status: "Upcoming",

    // This identifies it as a dummy/static event
    source: "dummy",
  },

  {
    id: 2,

    title: "Freshers Orientation 2026",
    category: "Orientation",
    date: "2026-08-25",
    time: "09:00 AM - 01:00 PM",

    location: "SUST Central Auditorium",

    organizer: "SWE Department",

    description:
      "Welcome program for newly admitted students of the Software Engineering department.",

    image: "/images/events/orientation.jpg",

    status: "Upcoming",

    source: "dummy",
  },

  {
    id: 3,

    title: "Programming Contest",
    category: "Competition",
    date: "2026-09-05",
    time: "02:00 PM - 06:00 PM",

    location: "SUST Central Auditorium",

    organizer: "SUST Computer Club",

    description:
      "A competitive programming contest for students interested in problem solving and algorithmic programming.",

    image: "/images/events/programming-contest.jpg",

    status: "Upcoming",

    source: "dummy",
  },
];

export default eventsData;