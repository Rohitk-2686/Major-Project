const authBaseUrl = 'http://localhost:5000/api/auth';

const parseJson = async (response) => {
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = payload?.message || 'Authentication request failed';
    throw new Error(message);
  }
  return payload;
};

export const registerUser = ({ name, email, password }) =>
  fetch(`${authBaseUrl}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  }).then(parseJson);

export const loginUser = ({ email, password }) =>
  fetch(`${authBaseUrl}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then(parseJson);
