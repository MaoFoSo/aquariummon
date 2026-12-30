
/* ═══════════════════════════════════════════════════ SAVE / LOAD ═══ */
async function saveGame(data) {
  try {
    localStorage.setItem("aquamon_save", JSON.stringify(data));
  } catch {}
}
async function loadSave() {
  try {
    const r = localStorage.getItem("aquamon_save");
    return r ? JSON.parse(r) : null;
  } catch {
    return null;
  }
}
async function deleteSave() {
  try {
    localStorage.removeItem("aquamon_save");
  } catch {}
}
