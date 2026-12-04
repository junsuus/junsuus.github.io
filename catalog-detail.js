const english = document.documentElement.lang === 'en';
const language = english ? 'en' : 'ko';
const suffix = english ? '-en' : '';
const key = new URLSearchParams(location.search).get('id');
const records = portfolioEntries[language];
const entry = Object.hasOwn(records, key) ? records[key] : null;
const title = document.getElementById('entry-title');

if (entry) {
  title.textContent = entry.title;
  document.title = entry.title + ' | ' + (english ? 'Junsu Ahn' : '안준수');
  document.getElementById('entry-back').href = entry.category + suffix + '.html';
  document.getElementById('entry-body').innerHTML = entry.body;

  const activeMenu = document.querySelector('nav [aria-current="page"]');
  if (activeMenu) activeMenu.removeAttribute('aria-current');
  document.querySelector('nav a[href="' + entry.category + suffix + '.html"]').setAttribute('aria-current', 'location');
  document.querySelector('.language-switch a').href =
    'detail' + (english ? '' : '-en') + '.html?id=' + encodeURIComponent(key);

  const files = Object.hasOwn(portfolioAttachments, key) ? portfolioAttachments[key] : [];
  const attachmentList = document.getElementById('attachment-items');
  for (const file of files) {
    if (!/^assets\/(?:[^/]+\/)*[^/]+$/.test(file.file) || file.file.includes('..') || file.file.includes('\\')) continue;
    const label = file[language] || file.en || file.ko || file.file;
    if (file.type === 'image') {
      const figure = document.createElement('figure');
      const image = document.createElement('img');
      image.src = file.file;
      image.alt = label;
      image.loading = 'lazy';
      figure.append(image);
      const caption = document.createElement('figcaption');
      caption.textContent = label;
      figure.append(caption);
      attachmentList.append(figure);
    } else {
      const paragraph = document.createElement('p');
      const link = document.createElement('a');
      link.href = file.file;
      link.textContent = label;
      paragraph.append(link);
      attachmentList.append(paragraph);
    }
  }
  document.getElementById('entry-attachments').hidden = !attachmentList.children.length;
} else {
  title.textContent = english ? 'Entry not found' : '항목을 찾을 수 없습니다';
  document.querySelector('.language-switch a').href = 'projects' + (english ? '' : '-en') + '.html';
}
