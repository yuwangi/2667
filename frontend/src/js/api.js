const API_PREFIX = '/api';

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_PREFIX}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.code && data.code !== 0) {
    const msg = data.message || `请求失败(${res.status})`;
    throw new Error(msg);
  }
  return data;
}

export const api = {
  register(payload) {
    return request('/auth/register', { method: 'POST', body: payload });
  },
  login(payload) {
    return request('/auth/login', { method: 'POST', body: payload });
  },
  meReviews(token) {
    return request('/reviews/me/list', { token });
  },
  listBooks(q = '') {
    const qs = q ? `?q=${encodeURIComponent(q)}` : '';
    return request(`/books${qs}`);
  },
  recommendations() {
    return request('/books/recommendations');
  },
  bookDetail(id) {
    return request(`/books/${id}`);
  },
  addReview(bookId, payload, token) {
    return request(`/reviews/${bookId}`, { method: 'POST', body: payload, token });
  },
  deleteReview(id, token) {
    return request(`/reviews/${id}`, { method: 'DELETE', token });
  },
  createBook(payload, token) {
    return request('/books', { method: 'POST', body: payload, token });
  }
};

