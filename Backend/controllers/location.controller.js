// controllers/location.controller.js

const STATES = [
  "Andhra Pradesh",
  "Telangana",
  "Karnataka",
  "Tamil Nadu",
  "Kerala",
  "Maharashtra",
  "Delhi",
  "Uttar Pradesh",
  "West Bengal",
];

const CITIES = [
  "Hyderabad",
  "Bangalore",
  "Chennai",
  "Mumbai",
  "Delhi",
  "Kolkata",
  "Vijayawada",
  "Guntur",
  "Warangal",
];

export const getStates = (req, res) => {
  const query = (req.query.q || "").toLowerCase();

  const results = STATES
    .filter((state) => state.toLowerCase().includes(query))
    .map((name) => ({ name }));

  res.json(results);
};

export const getCities = (req, res) => {
  const query = (req.query.q || "").toLowerCase();

  const results = CITIES
    .filter((city) => city.toLowerCase().includes(query))
    .map((name) => ({ name }));

  res.json(results);
};
