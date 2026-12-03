// Keep bookmarks from the combined Mods page working after the split.
function followModBookmark() {
  const fragment = location.hash.slice(1);
  const holo = ['gallery', 'holo-roadmap', 'holographic-crafting', 'door-on', 'door-off', 'door-description'];
  const tideborn = ['roadmap', 'devlog', 'regional-minerals', 'texture-rework', 'trail-companions',
    'the-first-leap', 'quests-and-hoofbeats', 'hearth-and-homeland'];
  let page;
  if (holo.includes(fragment)) page = 'holo-craft.html';
  else if ((fragment.startsWith('tideborn-') && !document.getElementById(fragment)) || tideborn.includes(fragment)) page = 'tideborn-origins.html';
  if (page) location.replace(page + location.search + location.hash);
}
followModBookmark();
window.addEventListener('hashchange', followModBookmark);
