// Level Up landing page.
// Set the public URLs of the two deployed apps here. Every "Open" link on the page uses them.
// The same addresses are written into index.html as fallbacks, so links still work if this script doesn't load.
const APP_URLS = {
  hr: 'https://level-up-hr.vercel.app',
  employee: 'https://level-up-employee.vercel.app',
};

document.querySelectorAll('[data-app]').forEach((link) => {
  const url = APP_URLS[link.dataset.app];
  if (url) link.href = url;
});
