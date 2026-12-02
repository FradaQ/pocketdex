'use strict';

const container = document.querySelector('#icons');
const iconSearch = document.querySelector('#icon-search');
const count = document.querySelector('#icon-count');
const svgNamespace = 'http://www.w3.org/2000/svg';

function iconTile(icon) {
  const tile = document.createElement('div');
  tile.className = 'icon';
  tile.dataset.source = icon.source;

  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('fill', 'currentColor');
  for (const sourcePath of icon.paths) {
    const path = document.createElementNS(svgNamespace, 'path');
    path.setAttribute('d', sourcePath.d);
    if (sourcePath.fill) path.setAttribute('fill', sourcePath.fill);
    if (sourcePath.fillRule) path.setAttribute('fill-rule', sourcePath.fillRule);
    svg.append(path);
  }

  const name = document.createElement('span');
  name.textContent = icon.zh;
  const english = document.createElement('small');
  english.textContent = icon.en;
  const source = document.createElement('small');
  source.className = 'icon-source';
  source.textContent = icon.source === 'pocketdex' ? 'PocketDex' : 'Pixelarticons';
  tile.append(svg, name, english, source);
  return tile;
}

function renderIcons() {
  const query = iconSearch.value.trim().toLowerCase();
  let matches = 0;
  const sections = [];
  for (const group of iconLibrary) {
    const icons = group.icons.filter(icon =>
      `${icon.zh} ${icon.en} ${icon.name}`.toLowerCase().includes(query));
    if (!icons.length) continue;
    matches += icons.length;
    const section = document.createElement('div');
    section.className = 'icon-group';
    const heading = document.createElement('h3');
    heading.textContent = group.zh;
    const english = document.createElement('span');
    english.className = 'group-label';
    english.textContent = group.en;
    heading.append(english);
    const grid = document.createElement('div');
    grid.className = 'icon-grid';
    grid.append(...icons.map(iconTile));
    section.append(heading, grid);
    sections.push(section);
  }
  container.replaceChildren(...sections);
  count.textContent = matches ? `${matches} 枚 / ${matches} icons` : '没有匹配的图标 / No matching icons';
}

iconSearch.addEventListener('input', renderIcons);
renderIcons();
