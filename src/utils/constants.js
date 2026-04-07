export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const MONTH_IMAGES = [
  "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=900&q=80", // Jan
  "https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=900&q=80", // Feb
  "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=900&q=80", // Mar
  "https://images.unsplash.com/photo-1490750967868-88df5691cd1b?w=900&q=80", // Apr
  "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=900&q=80", // May
  "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=900&q=80", // Jun
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80", // Jul
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80", // Aug
  "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=900&q=80", // Sep
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80", // Oct
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=80", // Nov
  "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=900&q=80", // Dec
];

// month-day format: "M-D"
export const HOLIDAYS = {
  "1-1":   "New Year's Day",
  "1-26":  "Republic Day",
  "3-8":   "Women's Day",
  "4-14":  "Ambedkar Jayanti",
  "4-22":  "Earth Day",
  "8-15":  "Independence Day",
  "10-2":  "Gandhi Jayanti",
  "10-31": "Halloween",
  "11-1":  "All Saints' Day",
  "12-24": "Christmas Eve",
  "12-25": "Christmas",
  "12-31": "New Year's Eve",
};

export const THEMES = [
  {
    name: "Slate",
    bg: "#1a1f2e",
    card: "#242938",
    accent: "#e8c77a",
    text: "#f0ece4",
    sub: "#8a9bb0",
    grid: "#2d3348",
    rangeStart: "#e8c77a",
    rangeEnd: "#e8c77a",
    inRange: "#e8c77a22",
    today: "#4a9eff",
  },
  {
    name: "Ivory",
    bg: "#f0ebe1",
    card: "#fffdf7",
    accent: "#c0392b",
    text: "#2c2416",
    sub: "#8a7a68",
    grid: "#ede8de",
    rangeStart: "#c0392b",
    rangeEnd: "#c0392b",
    inRange: "#c0392b18",
    today: "#2980b9",
  },
  {
    name: "Forest",
    bg: "#1a2620",
    card: "#202e28",
    accent: "#7ec88a",
    text: "#dff2e4",
    sub: "#7a9e84",
    grid: "#253228",
    rangeStart: "#7ec88a",
    rangeEnd: "#7ec88a",
    inRange: "#7ec88a20",
    today: "#f0c060",
  },
  {
    name: "Lavender",
    bg: "#1e1a2e",
    card: "#252140",
    accent: "#c9a0e0",
    text: "#f0ecf7",
    sub: "#9a8ab0",
    grid: "#2d2848",
    rangeStart: "#c9a0e0",
    rangeEnd: "#c9a0e0",
    inRange: "#c9a0e020",
    today: "#80d4c8",
  },
];

export const STORAGE_KEY = "wall_cal_notes_v1";
