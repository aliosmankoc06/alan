/* ============ BAŞLAT ============ */
document.addEventListener("mouseup", endCellDrag);

if (window.desktop && window.desktop.isElectron) {
  window.desktop.onExportBackup(() => exportDataFile());
  window.desktop.onImportBackup(() => triggerImportFile());
  window.desktop.onSavedPrograms(() => openSavedProgramsModal());
  window.desktop.onRestoreDefaults(() => restoreSchoolDefaults());
}

renderTabbar();
renderMain();
renderSidebarBrand();
renderDalFiltresiWidget();
renderUndoRedoBar();
applyTheme(currentTheme());
sonKayitBaslangicDurumunuGoster();
renderYilWidget();

// Dönem Arşivi, localStorage'ın küçük kotasına takılmamak için IndexedDB'de
// tutuluyor (bkz. model.js) — açılışta oradan asenkron yüklenip (varsa eski
// usul gömülü kayıtlar bir kerelik oraya taşınıp) ekrana yansıtılıyor.
if (typeof arsivSenkronEt === "function") {
  arsivSenkronEt().then(() => { if (typeof renderMain === "function") renderMain(); });
}

if (typeof bulutSenkronunuKontrolEt === "function") bulutSenkronunuKontrolEt();
if (typeof bulutBaslat === "function") bulutBaslat();
