// const API_URL = "http://localhost:5000/api";
const API_URL = process.env.NEXT_PUBLIC_API_URL;
console.log("API_URL:", API_URL);


export const signupUser = async (data) => {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const loginUser = async (data) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const bookSession = async (data, token) => {
  const res = await fetch(`${API_URL}/session/book`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getMySessions = async (token) => {
  const res = await fetch(`${API_URL}/session/my-sessions`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.json();
};
