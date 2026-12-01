const searchPanel = document.querySelector('#catalog-search');
const searchInput = document.querySelector('#file-search');
const searchResults = document.querySelector('#file-results');
const normalize = (text) => text.normalize('NFKC').toLocaleLowerCase('ja');
const groups = Array.from(document.querySelectorAll('.group'), (section) => ({
  section,
  categoryLink: document.querySelector('a[href="#' + section.id + '"]'),
  rows: Array.from(section.querySelectorAll('li'), (item) => ({
    item,
    text: normalize(section.querySelector('h3').textContent + ' ' + item.textContent),
  })),
}));

function filterFiles() {
  const words = normalize(searchInput.value).trim().split(/\s+/).filter(Boolean);
  let total = 0;
  for (const { section, categoryLink, rows } of groups) {
    let matches = 0;
    for (const { item, text } of rows) {
      item.hidden = !words.every((word) => text.includes(word));
      if (!item.hidden) matches++;
    }
    section.hidden = matches === 0;
    categoryLink.hidden = section.hidden;
    total += matches;
  }
  searchResults.textContent = total ? total + '件' : '該当するファイルがありません。';
}
searchInput.addEventListener('input', filterFiles);
filterFiles();
searchPanel.hidden = false;
searchResults.hidden = false;
