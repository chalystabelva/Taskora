/**
 * api.js — Taskora
 * ─────────────────────────────────────────────────────────────
 * Semua komunikasi dengan Google Apps Script REST API.
 *
 * CARA PAKAI:
 *   1. Deploy Google Apps Script sebagai Web App (Anyone can access)
 *   2. Ganti nilai API_URL di bawah dengan URL deployment kamu
 * ─────────────────────────────────────────────────────────────
 */

// ── KONFIGURASI — ganti URL ini setelah deploy Apps Script ──
const API_URL = 'https://script.google.com/macros/s/AKfycbzCm9cfMEYTKYkwBPgtL0-MyuC2AHFdxHn0D_PHwjtjHXzRMDbp07Ck8NBSDWcN45cK/exec';

// ─────────────────────────────────────────────
// GET — Ambil semua tugas
// ─────────────────────────────────────────────

/**
 * Mengambil seluruh data tugas dari Google Spreadsheet.
 * @returns {Promise<Array>} Array of task objects
 */
async function getTasks() {
  const res = await fetch(`${API_URL}?action=get`, {
    method: 'GET',
    redirect: 'follow',
  });
  if (!res.ok) throw new Error(`GET gagal: HTTP ${res.status}`);

  const json = await res.json();
  if (Array.isArray(json))            return json;
  if (json && Array.isArray(json.data)) return json.data;
  throw new Error('Format respons tidak dikenali.');
}

// ─────────────────────────────────────────────
// POST — Tambah tugas baru
// ─────────────────────────────────────────────

/**
 * Mengirim data tugas baru ke Spreadsheet.
 * @param {Object} taskData - { id, tanggalInput, mapel, judul, deskripsi, deadline, prioritas, status }
 * @returns {Promise<Object>}
 */
async function postTask(taskData) {
  const res = await fetch(API_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain' }, // text/plain untuk bypass CORS preflight
    body: JSON.stringify({ action: 'post', data: taskData }),
  });
  if (!res.ok) throw new Error(`POST gagal: HTTP ${res.status}`);
  return res.json();
}

// ─────────────────────────────────────────────
// UPDATE — Edit tugas berdasarkan ID
// ─────────────────────────────────────────────

/**
 * Memperbarui data tugas yang sudah ada.
 * @param {string} id - ID tugas yang akan diupdate
 * @param {Object} updatedData - field yang diperbarui
 * @returns {Promise<Object>}
 */
async function updateTask(id, updatedData) {
  const res = await fetch(API_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ action: 'update', id, data: updatedData }),
  });
  if (!res.ok) throw new Error(`UPDATE gagal: HTTP ${res.status}`);
  return res.json();
}

// ─────────────────────────────────────────────
// DELETE — Hapus tugas berdasarkan ID
// ─────────────────────────────────────────────

/**
 * Menghapus tugas dari Spreadsheet berdasarkan ID.
 * @param {string} id - ID tugas yang akan dihapus
 * @returns {Promise<Object>}
 */
async function deleteTask(id) {
  const res = await fetch(API_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ action: 'delete', id }),
  });
  if (!res.ok) throw new Error(`DELETE gagal: HTTP ${res.status}`);
  return res.json();
}
