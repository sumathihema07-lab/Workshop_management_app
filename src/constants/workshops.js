export const WORKSHOPS = [
  {
    name: "React Fundamentals",
    maxCapacity: 50,
    dates: ["2026-07-08", "2026-07-22", "2026-08-05"]
  },
  {
    name: "UI/UX Design",
    maxCapacity: 50,
    dates: ["2026-07-10", "2026-07-24", "2026-08-07"]
  },
  {
    name: "Python Basics",
    maxCapacity: 50,
    dates: ["2026-07-12", "2026-07-26", "2026-08-09"]
  },
  {
    name: "Data Science Intro",
    maxCapacity: 50,
    dates: ["2026-07-15", "2026-07-29", "2026-08-12"]
  }
];

export const WORKSHOP_NAMES = WORKSHOPS.map((workshop) => workshop.name);

export const getWorkshopCapacity = (workshopName) =>
  WORKSHOPS.find((workshop) => workshop.name === workshopName)?.maxCapacity ?? 50;
