const TOKEN_KEY = 'bookhub_token';
const USER_KEY = 'bookhub_user';

export const state = {
  get token() {
    return localStorage.getItem(TOKEN_KEY) || '';
  },
  set token(v) {
    if (v) localStorage.setItem(TOKEN_KEY, v);
    else localStorage.removeItem(TOKEN_KEY);
  },
  get user() {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  },
  set user(u) {
    if (u) localStorage.setItem(USER_KEY, JSON.stringify(u));
    else localStorage.removeItem(USER_KEY);
  },
  logout() {
    this.token = '';
    this.user = null;
  },
};

export function bindAuthDom() {
  const authed = document.querySelectorAll('[data-authed]');
  const guest = document.querySelectorAll('[data-guest]');
  if (state.token) {
    authed.forEach((el) => el.classList.remove('hidden'));
    guest.forEach((el) => el.classList.add('hidden'));
    const userNameEl = document.querySelector('#nav-username');
    if (userNameEl && state.user) {
      userNameEl.textContent = state.user.username;
    }
  } else {
    authed.forEach((el) => el.classList.add('hidden'));
    guest.forEach((el) => el.classList.remove('hidden'));
  }
}

