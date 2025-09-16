function setThemeCookie(theme) {
  document.cookie = `theme=${theme}; path=/; max-age=31536000`; 
}

function getThemeCookie() {
  const match = document.cookie.match(/(?:^|; )theme=([^;]*)/);
  return match ? match[1] : null;
}

const darkModeBtn = document.getElementById('darkModeBtn');


window.addEventListener('DOMContentLoaded', () => {
  const theme = getThemeCookie();
  if (theme === 'dark') {
    document.body.setAttribute('dark', '');
    darkModeBtn.textContent = 'Light Mode';
  } else {
    document.body.removeAttribute('dark');
    darkModeBtn.textContent = 'Dark Mode';
  }
});

darkModeBtn.addEventListener('click', () => {
  if (document.body.hasAttribute('dark')) {
    document.body.removeAttribute('dark');
    darkModeBtn.textContent = 'Dark Mode';
    setThemeCookie('light');
  } else {
    document.body.setAttribute('dark', '');
    darkModeBtn.textContent = 'Light Mode';
    setThemeCookie('dark');
  }
});