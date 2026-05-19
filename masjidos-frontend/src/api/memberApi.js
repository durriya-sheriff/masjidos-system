const BASE_URL = "http://127.0.0.1:8000/api";

export const getMembers = async () => {
  const res = await fetch(`${BASE_URL}/members`);
  return res.json();
};

export const addMember = async (data) => {
  const res = await fetch(`${BASE_URL}/members`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return res.json();
};

export const deleteMember = async (id) => {
  const res = await fetch(`${BASE_URL}/members/${id}`, {
    method: "DELETE",
  });

  return res.json();
};

export const updateMember = async (id, data) => {
  const res = await fetch(`${BASE_URL}/members/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};