const link = (cls, text) => {
  const a = document.createElement('a');
  a.href = 'download.html';
  a.className = cls;
  a.textContent = text;
  return a;
};

const nav = document.querySelector('header .nav-buttons');
if (nav && !nav.querySelector('a[href="download.html"]')) {
  nav.insertBefore(link('nav-icon-btn', '📥 Скачать'), nav.querySelector('.theme-toggle'));
}

if (!document.querySelector('a.dsd-download')) {
  let footer = document.querySelector('footer');
  if (!footer) {
    footer = document.createElement('footer');
    document.body.append(footer);
  }
  footer.style.cssText += ';width:100%;text-align:center;padding:24px 16px 40px;box-sizing:border-box';
  const a = link('dsd-download', '📥 Скачать приложения');
  a.style.cssText = 'display:inline-block;padding:12px 20px;border-radius:999px;background:#3f2a6e;color:#fff;text-decoration:none;font-weight:700';
  footer.append(a);
}
