export async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  if (response.status === 204) {
    return null;
  }

  const payload = await response.json();

  if (!response.ok) {
    const error = new Error(payload?.error?.message || 'Request failed.');
    error.details = payload?.error?.details || null;
    throw error;
  }

  return payload?.data ?? payload;
}
