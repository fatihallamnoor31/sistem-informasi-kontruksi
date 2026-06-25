/* ============================================================
   SIPKON – Sistem Informasi Perusahaan Konstruksi
   script.js – Complete Application Logic
   ============================================================ */

'use strict';

/* ============================================================
   1. AUTH & USER DATA
   ============================================================ */
const USERS = [
  { username:'admin',    password:'admin123',    role:'Administrator', nama:'Ahmad Fauzi',      nip:'ADM001' },
  { username:'pegawai',  password:'pegawai123',  role:'Pegawai',       nama:'Budi Santoso',     nip:'PGW001' },
  { username:'keuangan', password:'keuangan123', role:'Keuangan',      nama:'Citra Dewi',       nip:'KEU001' },
  { username:'manajer',  password:'manajer123',  role:'Manajer',       nama:'Dodi Wijaya',      nip:'MJR001' },
  { username:'it',       password:'it123',       role:'IT',            nama:'Eka Rahmawati',    nip:'IT001'  },
];

let currentUser = null;

/* ============================================================
   2. ROLE-BASED NAVIGATION
   ============================================================ */
const NAV_ITEMS = {
  Administrator: [
    { id:'dashboard',   label:'Dashboard',          icon:iconDashboard() },
    { id:'pegawai',     label:'Manajemen Pegawai',  icon:iconPegawai() },
    { id:'absensi',     label:'Manajemen Absensi',  icon:iconAbsensi() },
    { id:'keuangan',    label:'Manajemen Keuangan', icon:iconKeuangan() },
    { id:'proyek',      label:'Manajemen Proyek',   icon:iconProyek() },
    { id:'pemerintah',  label:'Bantuan Pemerintah', icon:iconGov() },
    { id:'backup',      label:'Backup & Validasi',  icon:iconBackup() },
    { id:'laporan',     label:'Laporan',            icon:iconLaporan() },
  ],
  Pegawai: [
    { id:'dashboard',  label:'Dashboard',         icon:iconDashboard() },
    { id:'absensi',    label:'Absensi Saya',       icon:iconAbsensi() },
    { id:'keuangan',   label:'Slip Gaji',          icon:iconKeuangan() },
  ],
  Keuangan: [
    { id:'dashboard',   label:'Dashboard',         icon:iconDashboard() },
    { id:'keuangan',    label:'Manajemen Keuangan',icon:iconKeuangan() },
    { id:'pemerintah',  label:'Bantuan Pemerintah',icon:iconGov() },
    { id:'laporan',     label:'Laporan Keuangan',  icon:iconLaporan() },
  ],
  Manajer: [
    { id:'dashboard',  label:'Dashboard',         icon:iconDashboard() },
    { id:'pegawai',    label:'Data Pegawai',       icon:iconPegawai() },
    { id:'proyek',     label:'Monitoring Proyek',  icon:iconProyek() },
    { id:'laporan',    label:'Laporan',            icon:iconLaporan() },
  ],
  IT: [
    { id:'dashboard',  label:'Dashboard',         icon:iconDashboard() },
    { id:'backup',     label:'Backup & Validasi',  icon:iconBackup() },
    { id:'laporan',    label:'Log Aktivitas',      icon:iconLaporan() },
  ],
};

function iconDashboard() { return `<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/></svg>`; }
function iconPegawai()   { return `<svg viewBox="0 0 20 20" fill="currentColor"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/></svg>`; }
function iconAbsensi()   { return `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/></svg>`; }
function iconKeuangan()  { return `<svg viewBox="0 0 20 20" fill="currentColor"><path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clip-rule="evenodd"/></svg>`; }
function iconProyek()    { return `<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/></svg>`; }
function iconGov()       { return `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5zm0 2.5L16 9v8h-2v-6H6v6H4V9l6-4.5z" clip-rule="evenodd"/></svg>`; }
function iconBackup()    { return `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M2 9.5A3.5 3.5 0 005.5 13H9v2.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 15.586V13h2.5a4.5 4.5 0 10-.616-8.958 4.002 4.002 0 10-7.753 1.977A3.5 3.5 0 002 9.5z" clip-rule="evenodd"/></svg>`; }
function iconLaporan()   { return `<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm2 10a1 1 0 10-2 0v3a1 1 0 102 0v-3zm2-3a1 1 0 011 1v5a1 1 0 11-2 0v-5a1 1 0 011-1zm4-1a1 1 0 10-2 0v6a1 1 0 102 0V8z" clip-rule="evenodd"/></svg>`; }

/* ============================================================
   3. SAMPLE DATA INITIALISATION
   ============================================================ */
function initData() {
  if (!ls('pegawai')) {
    ls('pegawai', JSON.stringify([
      { id:1, nip:'PGW001', nama:'Budi Santoso',      jabatan:'Manajer Proyek',      noHp:'081234567890', alamat:'Jl. Merdeka No.12, Banda Aceh' },
      { id:2, nip:'PGW002', nama:'Citra Dewi',        jabatan:'Staf Keuangan',       noHp:'082345678901', alamat:'Jl. Ahmad Yani No.5, Lhokseumawe' },
      { id:3, nip:'PGW003', nama:'Doni Pratama',      jabatan:'Kepala Teknik',       noHp:'083456789012', alamat:'Jl. Diponegoro No.8, Langsa' },
      { id:4, nip:'PGW004', nama:'Eka Saputra',       jabatan:'Mandor',              noHp:'084567890123', alamat:'Jl. Sudirman No.22, Meulaboh' },
      { id:5, nip:'PGW005', nama:'Fitri Rahayu',      jabatan:'Staf Administrasi',   noHp:'085678901234', alamat:'Jl. Gatot Subroto No.3, Sigli' },
      { id:6, nip:'PGW006', nama:'Gunawan Hadi',      jabatan:'Tim IT',              noHp:'086789012345', alamat:'Jl. Imam Bonjol No.17, Sabang' },
      { id:7, nip:'PGW007', nama:'Hesti Wulandari',   jabatan:'Pekerja Lapangan',    noHp:'087890123456', alamat:'Jl. Cut Nyak Dien No.6, Bireuen' },
      { id:8, nip:'PGW008', nama:'Irwan Kusuma',      jabatan:'Direktur',            noHp:'088901234567', alamat:'Jl. Teuku Umar No.1, Banda Aceh' },
    ]));
  }
  if (!ls('absensi')) {
    ls('absensi', JSON.stringify([
      { id:1, idPegawai:1, tanggal:'2025-06-01', status:'Hadir' },
      { id:2, idPegawai:2, tanggal:'2025-06-01', status:'Hadir' },
      { id:3, idPegawai:3, tanggal:'2025-06-01', status:'Izin' },
      { id:4, idPegawai:4, tanggal:'2025-06-02', status:'Hadir' },
      { id:5, idPegawai:5, tanggal:'2025-06-02', status:'Sakit' },
      { id:6, idPegawai:1, tanggal:'2025-06-03', status:'Hadir' },
      { id:7, idPegawai:2, tanggal:'2025-06-03', status:'Alpha' },
    ]));
  }
  if (!ls('keuangan')) {
    ls('keuangan', JSON.stringify([
      { id:1, idPegawai:1, gaji:8500000, danaBantuan:1000000, danaPembangunan:5000000, tanggal:'2025-06-01', keterangan:'Gaji Juni' },
      { id:2, idPegawai:2, gaji:6000000, danaBantuan:500000,  danaPembangunan:0,       tanggal:'2025-06-01', keterangan:'Gaji Juni' },
      { id:3, idPegawai:3, gaji:7500000, danaBantuan:750000,  danaPembangunan:2000000, tanggal:'2025-06-01', keterangan:'Gaji Juni' },
      { id:4, idPegawai:8, gaji:15000000,danaBantuan:2000000, danaPembangunan:10000000,tanggal:'2025-06-01', keterangan:'Gaji Juni Direktur' },
    ]));
  }
  if (!ls('proyek')) {
    ls('proyek', JSON.stringify([
      { id:1, nama:'Gedung Kantor Pusat Banda Aceh', status:'Berjalan',    mulai:'2025-01-15', selesai:'2025-12-31', progress:65, nilai:12500000000 },
      { id:2, nama:'Jembatan Krueng Aceh',           status:'Selesai',    mulai:'2024-03-01', selesai:'2025-02-28', progress:100,nilai:8000000000  },
      { id:3, nama:'Perumahan Subsidi Lhokseumawe',  status:'Berjalan',   mulai:'2025-02-01', selesai:'2026-01-31', progress:40, nilai:5500000000  },
      { id:4, nama:'Renovasi Pasar Langsa',          status:'Perencanaan',mulai:'2025-07-01', selesai:'2026-06-30', progress:10, nilai:3200000000  },
      { id:5, nama:'Drainase Kota Meulaboh',         status:'Ditunda',    mulai:'2025-05-01', selesai:'2025-11-30', progress:25, nilai:2100000000  },
    ]));
  }
  if (!ls('pemerintah')) {
    ls('pemerintah', JSON.stringify([
      { id:1, instansi:'Kementerian PUPR',              jenis:'Dana Pembangunan', nominal:15000000000 },
      { id:2, instansi:'Pemda Aceh',                    jenis:'Hibah',            nominal:5000000000  },
      { id:3, instansi:'Dinas PU Kota Banda Aceh',      jenis:'Subsidi',          nominal:2500000000  },
      { id:4, instansi:'Bappeda Provinsi Aceh',         jenis:'Bantuan Teknis',   nominal:1200000000  },
    ]));
  }
  if (!ls('backup')) {
    ls('backup', JSON.stringify([
      { id:1, tanggal:'2025-06-01 08:30', jenis:'Backup Otomatis', keterangan:'Backup harian terjadwal', status:'Sukses' },
      { id:2, tanggal:'2025-05-31 08:30', jenis:'Backup Otomatis', keterangan:'Backup harian terjadwal', status:'Sukses' },
      { id:3, tanggal:'2025-05-30 14:15', jenis:'Backup Manual',   keterangan:'Backup sebelum migrasi data', status:'Sukses' },
    ]));
  }
}

/* LocalStorage helpers */
function ls(key, val) {
  if (val === undefined) return localStorage.getItem(key);
  localStorage.setItem(key, val);
}
function getData(key) { return JSON.parse(ls(key) || '[]'); }
function setData(key, arr) { ls(key, JSON.stringify(arr)); }
function nextId(arr) { return arr.length ? Math.max(...arr.map(x=>x.id)) + 1 : 1; }

/* ============================================================
   4. LOGIN / LOGOUT
   ============================================================ */
function fillDemo(u, p) {
  document.getElementById('loginUsername').value = u;
  document.getElementById('loginPassword').value = p;
}

function handleLogin() {
  const u = document.getElementById('loginUsername').value.trim();
  const p = document.getElementById('loginPassword').value.trim();
  const found = USERS.find(x => x.username === u && x.password === p);
  if (!found) {
    showError('loginError', 'Username atau password salah!');
    return;
  }
  currentUser = found;
  ls('session', JSON.stringify(found));
  startApp();
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('session');
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('loginPage').classList.remove('hidden');
  document.getElementById('loginUsername').value = '';
  document.getElementById('loginPassword').value = '';
  clearCharts();
}

function showError(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 3500);
}

/* ============================================================
   5. APP STARTUP
   ============================================================ */
function startApp() {
  document.getElementById('loginPage').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');

  // Set user info in UI
  const av = currentUser.nama.charAt(0).toUpperCase();
  ['sidebarAvatar','topbarAvatar'].forEach(id => document.getElementById(id).textContent = av);
  document.getElementById('sidebarName').textContent = currentUser.nama;
  document.getElementById('sidebarRole').textContent = currentUser.role;
  document.getElementById('topbarName').textContent = currentUser.nama;
  document.getElementById('topbarRoleBadge').textContent = currentUser.role;

  buildNav();
  startClock();
  navigateTo('dashboard');
}

function buildNav() {
  const items = NAV_ITEMS[currentUser.role] || NAV_ITEMS.Pegawai;
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = '<div class="nav-section-title">Menu Utama</div>';
  items.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'nav-item';
    btn.setAttribute('data-page', item.id);
    btn.innerHTML = `${item.icon}<span>${item.label}</span>`;
    btn.onclick = () => navigateTo(item.id);
    nav.appendChild(btn);
  });
}

function navigateTo(pageId) {
  // Update active nav
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-page') === pageId);
  });

  // Switch page
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pg = document.getElementById('page-' + pageId);
  if (pg) pg.classList.add('active');

  // Update breadcrumb
  const navItems = NAV_ITEMS[currentUser.role] || [];
  const navItem = navItems.find(n => n.id === pageId);
  document.getElementById('topbarBreadcrumb').textContent = navItem ? navItem.label : pageId;

  // Close sidebar on mobile
  if (window.innerWidth <= 900) {
    document.getElementById('sidebar').classList.remove('open');
  }

  // Render page content
  switch(pageId) {
    case 'dashboard':   renderDashboard(); break;
    case 'pegawai':     renderPegawai(); break;
    case 'absensi':     renderAbsensi(); break;
    case 'keuangan':    renderKeuangan(); break;
    case 'proyek':      renderProyek(); break;
    case 'pemerintah':  renderPemerintah(); break;
    case 'backup':      renderBackup(); break;
    case 'laporan':     break;
  }
}

/* ============================================================
   6. CLOCK
   ============================================================ */
function startClock() {
  function tick() {
    const now = new Date();
    document.getElementById('topbarTime').textContent =
      now.toLocaleDateString('id-ID', { weekday:'short', day:'numeric', month:'short', year:'numeric' }) +
      ' ' + now.toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' });
  }
  tick();
  setInterval(tick, 1000);
}

/* ============================================================
   7. TOAST
   ============================================================ */
let toastTimer;
function toast(msg, type='success') {
  const el = document.getElementById('toast');
  el.textContent = (type === 'success' ? '✓ ' : type === 'error' ? '✗ ' : '⚠ ') + msg;
  el.className = `toast ${type}`;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
}

/* ============================================================
   8. MODAL HELPERS
   ============================================================ */
function showModal(id) {
  document.getElementById(id).classList.remove('hidden');
}
function hideModal(id) {
  document.getElementById(id).classList.add('hidden');
}

/* ============================================================
   9. DASHBOARD
   ============================================================ */
let chartK = null, chartP = null;

function clearCharts() {
  if (chartK) { chartK.destroy(); chartK = null; }
  if (chartP) { chartP.destroy(); chartP = null; }
}

function renderDashboard() {
  const pegawai    = getData('pegawai');
  const proyek     = getData('proyek');
  const keuangan   = getData('keuangan');
  const pemerintah = getData('pemerintah');
  const backup     = getData('backup');

  const totalGaji        = keuangan.reduce((s,k) => s + (k.gaji||0), 0);
  const totalPengeluaran = keuangan.reduce((s,k) => s + (k.gaji||0) + (k.danaPembangunan||0), 0);
  const totalBantuan     = pemerintah.reduce((s,p) => s + (p.nominal||0), 0);
  const lastBackup       = backup.length ? backup[0].tanggal : 'Belum Ada';

  document.getElementById('dashboardStats').innerHTML = `
    ${statCard('👥', 'stat-icon-blue',   pegawai.length,           'Total Pegawai')}
    ${statCard('🏗️', 'stat-icon-orange', proyek.length,             'Total Proyek')}
    ${statCard('🏛️', 'stat-icon-green',  fmtRp(totalBantuan),       'Total Dana Bantuan')}
    ${statCard('💸', 'stat-icon-red',    fmtRp(totalPengeluaran),   'Total Pengeluaran')}
    ${statCard('💰', 'stat-icon-purple', fmtRp(totalGaji),          'Total Gaji Pegawai')}
    ${statCard('💾', 'stat-icon-yellow', lastBackup,                 'Backup Terakhir')}
  `;

  renderChartKeuangan(keuangan);
  renderChartProyek(proyek);
  renderRecentProyek(proyek);
  renderRecentKeuangan(keuangan);
}

function statCard(icon, iconClass, value, label) {
  return `
    <div class="stat-card">
      <div class="stat-icon ${iconClass}">${icon}</div>
      <div class="stat-body">
        <div class="stat-value">${value}</div>
        <div class="stat-label">${label}</div>
      </div>
    </div>`;
}

function renderChartKeuangan(keuangan) {
  clearCharts();
  const ctx = document.getElementById('chartKeuangan').getContext('2d');
  const labels = ['Jan','Feb','Mar','Apr','Mei','Jun'];
  const gaji    = [45, 45, 45, 45, 45, keuangan.reduce((s,k)=>s+(k.gaji||0),0)/1e6];
  const bantuan = [30, 35, 40, 38, 42, keuangan.reduce((s,k)=>s+(k.danaBantuan||0),0)/1e6];
  chartK = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label:'Gaji (juta)',       data: gaji,    backgroundColor:'rgba(232,87,26,0.8)',  borderRadius:6 },
        { label:'Bantuan (juta)',    data: bantuan,  backgroundColor:'rgba(245,166,35,0.8)', borderRadius:6 },
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position:'bottom', labels: { font: { size:11 } } } },
      scales: { y: { beginAtZero: true, ticks: { font: { size:11 } } }, x: { ticks: { font: { size:11 } } } }
    }
  });
}

function renderChartProyek(proyek) {
  const ctx = document.getElementById('chartProyek').getContext('2d');
  const counts = {
    Berjalan:    proyek.filter(p=>p.status==='Berjalan').length,
    Selesai:     proyek.filter(p=>p.status==='Selesai').length,
    Perencanaan: proyek.filter(p=>p.status==='Perencanaan').length,
    Ditunda:     proyek.filter(p=>p.status==='Ditunda').length,
  };
  chartP = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(counts),
      datasets: [{
        data: Object.values(counts),
        backgroundColor: ['#E8571A','#22C55E','#3B82F6','#EF4444'],
        borderWidth: 0,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position:'bottom', labels: { font: { size:11 } } } }
    }
  });
}

function renderRecentProyek(proyek) {
  const items = proyek.slice(-4).reverse();
  document.getElementById('recentProyek').innerHTML = items.map(p => `
    <div class="recent-item">
      <div class="recent-dot" style="background:${statusColor(p.status)}"></div>
      <div class="recent-info">
        <div class="recent-name">${p.nama}</div>
        <div class="recent-meta">${p.status} · ${p.progress}%</div>
      </div>
    </div>`).join('');
}

function renderRecentKeuangan(keuangan) {
  const items = keuangan.slice(-4).reverse();
  const pegawai = getData('pegawai');
  document.getElementById('recentKeuangan').innerHTML = items.map(k => {
    const peg = pegawai.find(p=>p.id===k.idPegawai);
    return `
    <div class="recent-item">
      <div class="recent-dot" style="background:#22C55E"></div>
      <div class="recent-info">
        <div class="recent-name">${peg ? peg.nama : 'Unknown'}</div>
        <div class="recent-meta">${fmtRp(k.gaji)} · ${k.tanggal}</div>
      </div>
    </div>`;
  }).join('');
}

/* ============================================================
   10. MANAJEMEN PEGAWAI
   ============================================================ */
function renderPegawai() {
  const data = getData('pegawai');
  const tbody = document.getElementById('tbodyPegawai');
  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><div class="empty-icon">👥</div><p>Belum ada data pegawai</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = data.map(p => `
    <tr>
      <td><strong>${p.nip}</strong></td>
      <td>${p.nama}</td>
      <td><span class="badge badge-info">${p.jabatan}</span></td>
      <td>${p.noHp}</td>
      <td class="text-muted text-sm">${p.alamat}</td>
      <td>
        <div style="display:flex;gap:0.25rem;flex-wrap:wrap;">
          <button class="btn btn-sm btn-outline" onclick="detailPegawai(${p.id})">Detail</button>
          <button class="btn btn-sm btn-primary" onclick="editPegawai(${p.id})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deletePegawai(${p.id})">Hapus</button>
        </div>
      </td>
    </tr>`).join('');
}

function showModal_Pegawai_clear() {
  document.getElementById('pegawaiId').value = '';
  document.getElementById('pegawaiNip').value = '';
  document.getElementById('pegawaiNama').value = '';
  document.getElementById('pegawaiJabatan').value = 'Direktur';
  document.getElementById('pegawaiNoHp').value = '';
  document.getElementById('pegawaiAlamat').value = '';
  document.getElementById('modalPegawaiTitle').textContent = 'Tambah Pegawai';
}

// Override showModal for Pegawai to clear form
const _showModal = showModal;
window.showModal = function(id) {
  if (id === 'modalPegawai') showModal_Pegawai_clear();
  if (id === 'modalAbsensi') populatePegawaiSelect('absensiPegawai');
  if (id === 'modalKeuangan') {
    document.getElementById('keuanganId').value='';
    document.getElementById('modalKeuanganTitle').textContent='Input Transaksi';
    ['keuanganGaji','keuanganDanaBantuan','keuanganDanaPembangunan','keuanganKeterangan'].forEach(i=>document.getElementById(i).value='');
    document.getElementById('keuanganTanggal').value = today();
    populatePegawaiSelect('keuanganPegawai');
  }
  if (id === 'modalProyek') {
    document.getElementById('proyekId').value='';
    ['proyekNama','proyekProgress','proyekMulai','proyekSelesai','proyekNilai'].forEach(i=>document.getElementById(i).value='');
    document.getElementById('proyekStatus').value='Perencanaan';
    document.getElementById('modalProyekTitle').textContent='Tambah Proyek';
  }
  if (id === 'modalPemerintah') {
    document.getElementById('pemerintahId').value='';
    ['pemerintahInstansi','pemerintahNominal'].forEach(i=>document.getElementById(i).value='');
    document.getElementById('modalPemerintahTitle').textContent='Input Bantuan Pemerintah';
  }
  document.getElementById(id).classList.remove('hidden');
};

function savePegawai() {
  const id   = document.getElementById('pegawaiId').value;
  const nip  = document.getElementById('pegawaiNip').value.trim();
  const nama = document.getElementById('pegawaiNama').value.trim();
  if (!nip || !nama) { toast('NIP dan Nama wajib diisi!','error'); return; }
  const arr = getData('pegawai');
  const obj = {
    nip, nama,
    jabatan: document.getElementById('pegawaiJabatan').value,
    noHp:    document.getElementById('pegawaiNoHp').value.trim(),
    alamat:  document.getElementById('pegawaiAlamat').value.trim(),
  };
  if (id) {
    const idx = arr.findIndex(x=>x.id==id);
    arr[idx] = { ...arr[idx], ...obj };
    toast('Data pegawai berhasil diperbarui');
  } else {
    arr.push({ id: nextId(arr), ...obj });
    toast('Pegawai berhasil ditambahkan');
  }
  setData('pegawai', arr);
  hideModal('modalPegawai');
  renderPegawai();
}

function editPegawai(id) {
  const p = getData('pegawai').find(x=>x.id===id);
  if (!p) return;
  document.getElementById('pegawaiId').value = p.id;
  document.getElementById('pegawaiNip').value = p.nip;
  document.getElementById('pegawaiNama').value = p.nama;
  document.getElementById('pegawaiJabatan').value = p.jabatan;
  document.getElementById('pegawaiNoHp').value = p.noHp;
  document.getElementById('pegawaiAlamat').value = p.alamat;
  document.getElementById('modalPegawaiTitle').textContent = 'Edit Pegawai';
  document.getElementById('modalPegawai').classList.remove('hidden');
}

function deletePegawai(id) {
  if (!confirm('Hapus pegawai ini?')) return;
  setData('pegawai', getData('pegawai').filter(x=>x.id!==id));
  toast('Pegawai dihapus','warning');
  renderPegawai();
}

function detailPegawai(id) {
  const p = getData('pegawai').find(x=>x.id===id);
  if (!p) return;
  const abs = getData('absensi').filter(a=>a.idPegawai===id);
  const keu = getData('keuangan').filter(k=>k.idPegawai===id);
  document.getElementById('modalDetailTitle').textContent = `Detail: ${p.nama}`;
  document.getElementById('modalDetailBody').innerHTML = `
    <div class="detail-grid" style="margin-bottom:1rem">
      ${detailItem('NIP', p.nip)}
      ${detailItem('Nama', p.nama)}
      ${detailItem('Jabatan', p.jabatan)}
      ${detailItem('No HP', p.noHp)}
      ${detailItem('Alamat', p.alamat, true)}
    </div>
    <hr style="border:none;border-top:1px solid var(--border);margin:1rem 0"/>
    <div style="font-weight:600;margin-bottom:0.5rem">Statistik Absensi (${abs.length} record)</div>
    <div style="display:flex;gap:1rem;margin-bottom:1rem;flex-wrap:wrap">
      ${['Hadir','Izin','Sakit','Alpha'].map(s=>`<span class="badge ${absBadge(s)}">${s}: ${abs.filter(a=>a.status===s).length}</span>`).join('')}
    </div>
    <div style="font-weight:600;margin-bottom:0.5rem">Total Gaji Diterima</div>
    <div style="font-size:1.25rem;font-weight:800;color:var(--primary)">${fmtRp(keu.reduce((s,k)=>s+(k.gaji||0),0))}</div>
  `;
  showModal('modalDetail');
}

function detailItem(label, val, full=false) {
  return `<div class="detail-item${full?' style="grid-column:1/-1"':''}"><div class="detail-label">${label}</div><div class="detail-value">${val||'-'}</div></div>`;
}

/* ============================================================
   11. MANAJEMEN ABSENSI
   ============================================================ */
function renderAbsensi() {
  const pegawai = getData('pegawai');
  const filter  = document.getElementById('filterBulanAbsensi').value;
  let data      = getData('absensi');
  if (filter) data = data.filter(a => a.tanggal && a.tanggal.substring(5,7) === filter);

  const tbody = document.getElementById('tbodyAbsensi');
  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><div class="empty-icon">📋</div><p>Tidak ada data absensi</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = data.map(a => {
    const peg = pegawai.find(p=>p.id===a.idPegawai);
    return `
    <tr>
      <td><strong>${peg ? peg.nama : 'Unknown'}</strong><div class="text-sm text-muted">${peg ? peg.jabatan : ''}</div></td>
      <td>${a.tanggal}</td>
      <td><span class="badge ${absBadge(a.status)}">${a.status}</span></td>
      <td>
        <button class="btn btn-sm btn-primary" onclick="editAbsensi(${a.id})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deleteAbsensi(${a.id})">Hapus</button>
      </td>
    </tr>`;
  }).join('');
}

function absBadge(s) {
  return {Hadir:'badge-success',Izin:'badge-warning',Sakit:'badge-info',Alpha:'badge-danger'}[s]||'badge-gray';
}

function saveAbsensi() {
  const id = document.getElementById('absensiId').value;
  const idPeg = parseInt(document.getElementById('absensiPegawai').value);
  const tgl = document.getElementById('absensiTanggal').value;
  const status = document.getElementById('absensiStatus').value;
  if (!idPeg || !tgl) { toast('Lengkapi data!','error'); return; }
  const arr = getData('absensi');
  const obj = { idPegawai:idPeg, tanggal:tgl, status };
  if (id) {
    const idx = arr.findIndex(x=>x.id==id);
    arr[idx] = { ...arr[idx], ...obj };
  } else {
    arr.push({ id:nextId(arr), ...obj });
  }
  setData('absensi', arr);
  toast('Absensi berhasil disimpan');
  hideModal('modalAbsensi');
  renderAbsensi();
}

function editAbsensi(id) {
  const a = getData('absensi').find(x=>x.id===id);
  if (!a) return;
  populatePegawaiSelect('absensiPegawai');
  document.getElementById('absensiId').value = a.id;
  document.getElementById('absensiPegawai').value = a.idPegawai;
  document.getElementById('absensiTanggal').value = a.tanggal;
  document.getElementById('absensiStatus').value = a.status;
  showModal('modalAbsensi');
}

function deleteAbsensi(id) {
  if (!confirm('Hapus data absensi?')) return;
  setData('absensi', getData('absensi').filter(x=>x.id!==id));
  toast('Absensi dihapus','warning');
  renderAbsensi();
}

/* ============================================================
   12. MANAJEMEN KEUANGAN
   ============================================================ */
function renderKeuangan() {
  const pegawai  = getData('pegawai');
  const keuangan = getData('keuangan');

  const totGaji    = keuangan.reduce((s,k) => s+(k.gaji||0), 0);
  const totBantuan = keuangan.reduce((s,k) => s+(k.danaBantuan||0), 0);
  const totPemb    = keuangan.reduce((s,k) => s+(k.danaPembangunan||0), 0);
  const totAll     = totGaji + totBantuan + totPemb;

  document.getElementById('keuanganStats').innerHTML = `
    ${statCard('💰','stat-icon-green',  fmtRp(totGaji),    'Total Gaji')}
    ${statCard('🏛️','stat-icon-blue',   fmtRp(totBantuan),  'Dana Bantuan')}
    ${statCard('🏗️','stat-icon-orange', fmtRp(totPemb),     'Dana Pembangunan')}
    ${statCard('📊','stat-icon-purple', fmtRp(totAll),      'Total Transaksi')}
  `;

  const tbody = document.getElementById('tbodyKeuangan');
  if (!keuangan.length) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">💰</div><p>Belum ada transaksi</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = keuangan.map(k => {
    const peg = pegawai.find(p=>p.id===k.idPegawai);
    return `
    <tr>
      <td><strong>${peg ? peg.nama : 'Unknown'}</strong></td>
      <td>${fmtRp(k.gaji)}</td>
      <td>${fmtRp(k.danaBantuan)}</td>
      <td>${fmtRp(k.danaPembangunan)}</td>
      <td>${k.tanggal}</td>
      <td class="text-muted text-sm">${k.keterangan}</td>
      <td>
        <button class="btn btn-sm btn-primary" onclick="editKeuangan(${k.id})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deleteKeuangan(${k.id})">Hapus</button>
      </td>
    </tr>`;
  }).join('');
}

function saveKeuangan() {
  const id = document.getElementById('keuanganId').value;
  const idPeg = parseInt(document.getElementById('keuanganPegawai').value);
  if (!idPeg) { toast('Pilih pegawai!','error'); return; }
  const arr = getData('keuangan');
  const obj = {
    idPegawai: idPeg,
    gaji:              parseFloat(document.getElementById('keuanganGaji').value)||0,
    danaBantuan:       parseFloat(document.getElementById('keuanganDanaBantuan').value)||0,
    danaPembangunan:   parseFloat(document.getElementById('keuanganDanaPembangunan').value)||0,
    tanggal:           document.getElementById('keuanganTanggal').value || today(),
    keterangan:        document.getElementById('keuanganKeterangan').value,
  };
  if (id) {
    const idx = arr.findIndex(x=>x.id==id);
    arr[idx] = { ...arr[idx], ...obj };
    toast('Transaksi diperbarui');
  } else {
    arr.push({ id:nextId(arr), ...obj });
    toast('Transaksi berhasil disimpan');
  }
  setData('keuangan', arr);
  hideModal('modalKeuangan');
  renderKeuangan();
}

function editKeuangan(id) {
  const k = getData('keuangan').find(x=>x.id===id);
  if (!k) return;
  populatePegawaiSelect('keuanganPegawai');
  document.getElementById('keuanganId').value = k.id;
  document.getElementById('keuanganPegawai').value = k.idPegawai;
  document.getElementById('keuanganGaji').value = k.gaji;
  document.getElementById('keuanganDanaBantuan').value = k.danaBantuan;
  document.getElementById('keuanganDanaPembangunan').value = k.danaPembangunan;
  document.getElementById('keuanganTanggal').value = k.tanggal;
  document.getElementById('keuanganKeterangan').value = k.keterangan;
  document.getElementById('modalKeuanganTitle').textContent = 'Edit Transaksi';
  document.getElementById('modalKeuangan').classList.remove('hidden');
}

function deleteKeuangan(id) {
  if (!confirm('Hapus transaksi ini?')) return;
  setData('keuangan', getData('keuangan').filter(x=>x.id!==id));
  toast('Transaksi dihapus','warning');
  renderKeuangan();
}

/* ============================================================
   13. MANAJEMEN PROYEK
   ============================================================ */
function renderProyek() {
  const data = getData('proyek');
  const grid = document.getElementById('proyekGrid');
  if (!data.length) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🏗️</div><p>Belum ada proyek</p></div>`;
    return;
  }
  grid.innerHTML = data.map(p => `
    <div class="project-card">
      <div class="project-card-header">
        <div class="project-name">${p.nama}</div>
        <span class="badge ${proyekBadge(p.status)}">${p.status}</span>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-label"><span>Progress</span><span>${p.progress}%</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${p.progress}%"></div></div>
      </div>
      <div class="project-meta">
        <span>📅 ${p.mulai}</span>
        <span>🏁 ${p.selesai}</span>
        <span>💰 ${fmtRpShort(p.nilai)}</span>
      </div>
      <div class="project-actions">
        <button class="btn btn-sm btn-outline" onclick="detailProyek(${p.id})">Detail</button>
        <button class="btn btn-sm btn-primary" onclick="editProyek(${p.id})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deleteProyek(${p.id})">Hapus</button>
      </div>
    </div>`).join('');
}

function proyekBadge(s) {
  return {Berjalan:'badge-orange',Selesai:'badge-success',Perencanaan:'badge-info',Ditunda:'badge-danger'}[s]||'badge-gray';
}

function saveProyek() {
  const id = document.getElementById('proyekId').value;
  const nama = document.getElementById('proyekNama').value.trim();
  if (!nama) { toast('Nama proyek wajib diisi!','error'); return; }
  const arr = getData('proyek');
  const obj = {
    nama,
    status:   document.getElementById('proyekStatus').value,
    progress: parseInt(document.getElementById('proyekProgress').value)||0,
    mulai:    document.getElementById('proyekMulai').value,
    selesai:  document.getElementById('proyekSelesai').value,
    nilai:    parseFloat(document.getElementById('proyekNilai').value)||0,
  };
  if (id) {
    const idx = arr.findIndex(x=>x.id==id);
    arr[idx] = { ...arr[idx], ...obj };
    toast('Proyek diperbarui');
  } else {
    arr.push({ id:nextId(arr), ...obj });
    toast('Proyek berhasil ditambahkan');
  }
  setData('proyek', arr);
  hideModal('modalProyek');
  renderProyek();
}

function editProyek(id) {
  const p = getData('proyek').find(x=>x.id===id);
  if (!p) return;
  document.getElementById('proyekId').value = p.id;
  document.getElementById('proyekNama').value = p.nama;
  document.getElementById('proyekStatus').value = p.status;
  document.getElementById('proyekProgress').value = p.progress;
  document.getElementById('proyekMulai').value = p.mulai;
  document.getElementById('proyekSelesai').value = p.selesai;
  document.getElementById('proyekNilai').value = p.nilai;
  document.getElementById('modalProyekTitle').textContent = 'Edit Proyek';
  document.getElementById('modalProyek').classList.remove('hidden');
}

function deleteProyek(id) {
  if (!confirm('Hapus proyek ini?')) return;
  setData('proyek', getData('proyek').filter(x=>x.id!==id));
  toast('Proyek dihapus','warning');
  renderProyek();
}

function detailProyek(id) {
  const p = getData('proyek').find(x=>x.id===id);
  if (!p) return;
  document.getElementById('modalDetailTitle').textContent = 'Detail Proyek';
  document.getElementById('modalDetailBody').innerHTML = `
    <div class="detail-grid">
      ${detailItem('Nama Proyek', p.nama, true)}
      ${detailItem('Status', `<span class="badge ${proyekBadge(p.status)}">${p.status}</span>`)}
      ${detailItem('Progress', p.progress + '%')}
      ${detailItem('Tanggal Mulai', p.mulai)}
      ${detailItem('Tanggal Selesai', p.selesai)}
      ${detailItem('Nilai Kontrak', fmtRp(p.nilai))}
    </div>
    <div style="margin-top:1rem">
      <div class="progress-label"><span>Progress Keseluruhan</span><span>${p.progress}%</span></div>
      <div class="progress-bar" style="height:12px"><div class="progress-fill" style="width:${p.progress}%"></div></div>
    </div>
  `;
  showModal('modalDetail');
}

/* ============================================================
   14. MANAJEMEN PEMERINTAH
   ============================================================ */
function renderPemerintah() {
  const data = getData('pemerintah');
  const tbody = document.getElementById('tbodyPemerintah');
  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><div class="empty-icon">🏛️</div><p>Belum ada data bantuan</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = data.map(p => `
    <tr>
      <td><strong>${p.instansi}</strong></td>
      <td><span class="badge badge-purple">${p.jenis}</span></td>
      <td><strong>${fmtRp(p.nominal)}</strong></td>
      <td>
        <button class="btn btn-sm btn-primary" onclick="editPemerintah(${p.id})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deletePemerintah(${p.id})">Hapus</button>
      </td>
    </tr>`).join('');
}

function savePemerintah() {
  const id = document.getElementById('pemerintahId').value;
  const instansi = document.getElementById('pemerintahInstansi').value.trim();
  if (!instansi) { toast('Nama instansi wajib diisi!','error'); return; }
  const arr = getData('pemerintah');
  const obj = {
    instansi,
    jenis:   document.getElementById('pemerintahJenis').value,
    nominal: parseFloat(document.getElementById('pemerintahNominal').value)||0,
  };
  if (id) {
    const idx = arr.findIndex(x=>x.id==id);
    arr[idx] = { ...arr[idx], ...obj };
    toast('Data bantuan diperbarui');
  } else {
    arr.push({ id:nextId(arr), ...obj });
    toast('Data bantuan berhasil disimpan');
  }
  setData('pemerintah', arr);
  hideModal('modalPemerintah');
  renderPemerintah();
}

function editPemerintah(id) {
  const p = getData('pemerintah').find(x=>x.id===id);
  if (!p) return;
  document.getElementById('pemerintahId').value = p.id;
  document.getElementById('pemerintahInstansi').value = p.instansi;
  document.getElementById('pemerintahJenis').value = p.jenis;
  document.getElementById('pemerintahNominal').value = p.nominal;
  document.getElementById('modalPemerintahTitle').textContent = 'Edit Bantuan';
  document.getElementById('modalPemerintah').classList.remove('hidden');
}

function deletePemerintah(id) {
  if (!confirm('Hapus data bantuan ini?')) return;
  setData('pemerintah', getData('pemerintah').filter(x=>x.id!==id));
  toast('Data bantuan dihapus','warning');
  renderPemerintah();
}

/* ============================================================
   15. BACKUP & VALIDASI
   ============================================================ */
function renderBackup() {
  const data = getData('backup');
  const tbody = document.getElementById('tbodyBackup');
  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="4"><div class="empty-state"><div class="empty-icon">💾</div><p>Belum ada log backup</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = data.map(b => `
    <tr>
      <td>${b.tanggal}</td>
      <td>${b.jenis}</td>
      <td>${b.keterangan}</td>
      <td><span class="badge ${b.status==='Sukses'?'badge-success':'badge-danger'}">${b.status}</span></td>
    </tr>`).join('');
}

function doBackup() {
  const allData = {
    pegawai:    getData('pegawai'),
    absensi:    getData('absensi'),
    keuangan:   getData('keuangan'),
    proyek:     getData('proyek'),
    pemerintah: getData('pemerintah'),
    exportedAt: new Date().toISOString(),
    version: '1.0',
  };
  const blob = new Blob([JSON.stringify(allData, null, 2)], { type:'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url;
  a.download = `sipkon_backup_${today()}.json`;
  a.click();
  URL.revokeObjectURL(url);

  const backups = getData('backup');
  backups.unshift({
    id: nextId(backups),
    tanggal: nowStr(),
    jenis: 'Backup Manual',
    keterangan: 'Backup via sistem',
    status: 'Sukses',
  });
  setData('backup', backups);
  toast('Backup berhasil diunduh!');
  renderBackup();
}

function doRestore(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.pegawai)    setData('pegawai',    data.pegawai);
      if (data.absensi)    setData('absensi',    data.absensi);
      if (data.keuangan)   setData('keuangan',   data.keuangan);
      if (data.proyek)     setData('proyek',     data.proyek);
      if (data.pemerintah) setData('pemerintah', data.pemerintah);

      const backups = getData('backup');
      backups.unshift({
        id: nextId(backups),
        tanggal: nowStr(),
        jenis: 'Restore Database',
        keterangan: `Restore dari file: ${file.name}`,
        status: 'Sukses',
      });
      setData('backup', backups);
      toast('Data berhasil dipulihkan dari backup!');
      renderBackup();
    } catch(err) {
      toast('File backup tidak valid!','error');
    }
  };
  reader.readAsText(file);
  input.value = '';
}

function doValidasi() {
  const pegawai  = getData('pegawai');
  const absensi  = getData('absensi');
  const keuangan = getData('keuangan');
  const proyek   = getData('proyek');

  let issues = [];
  const pegIds = pegawai.map(p=>p.id);
  absensi.forEach(a => { if (!pegIds.includes(a.idPegawai)) issues.push(`Absensi ID ${a.id}: pegawai tidak ditemukan`); });
  keuangan.forEach(k => { if (!pegIds.includes(k.idPegawai)) issues.push(`Keuangan ID ${k.id}: pegawai tidak ditemukan`); });
  proyek.forEach(p => { if (p.progress < 0 || p.progress > 100) issues.push(`Proyek "${p.nama}": progress tidak valid`); });

  const backups = getData('backup');
  backups.unshift({
    id: nextId(backups),
    tanggal: nowStr(),
    jenis: 'Validasi Data',
    keterangan: issues.length ? `${issues.length} masalah ditemukan` : 'Semua data valid',
    status: issues.length ? 'Warning' : 'Sukses',
  });
  setData('backup', backups);

  if (issues.length) {
    toast(`Validasi selesai: ${issues.length} masalah ditemukan`,'warning');
    alert('Masalah ditemukan:\n' + issues.join('\n'));
  } else {
    toast('Validasi selesai: Semua data valid ✓');
  }
  renderBackup();
}

/* ============================================================
   16. LAPORAN
   ============================================================ */
function generateLaporan(type) {
  const preview = document.getElementById('laporanPreview');
  const content = document.getElementById('laporanContent');
  preview.classList.remove('hidden');
  preview.scrollIntoView({ behavior:'smooth' });

  const now = new Date().toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' });

  switch(type) {
    case 'pegawai': {
      const data = getData('pegawai');
      content.innerHTML = `
        <h2>📋 Laporan Data Pegawai</h2>
        <div class="laporan-meta">PT. SIPKON Konstruksi · Dicetak: ${now} · Total: ${data.length} pegawai</div>
        <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>NIP</th><th>Nama</th><th>Jabatan</th><th>No HP</th><th>Alamat</th></tr></thead>
          <tbody>${data.map(p=>`<tr><td>${p.nip}</td><td>${p.nama}</td><td>${p.jabatan}</td><td>${p.noHp}</td><td>${p.alamat}</td></tr>`).join('')}</tbody>
        </table></div>`;
      break;
    }
    case 'absensi': {
      const abs = getData('absensi');
      const peg = getData('pegawai');
      content.innerHTML = `
        <h2>📋 Laporan Absensi</h2>
        <div class="laporan-meta">PT. SIPKON Konstruksi · Dicetak: ${now} · Total: ${abs.length} record</div>
        <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Pegawai</th><th>Tanggal</th><th>Status</th></tr></thead>
          <tbody>${abs.map(a=>{const p=peg.find(x=>x.id===a.idPegawai);return`<tr><td>${p?p.nama:'?'}</td><td>${a.tanggal}</td><td><span class="badge ${absBadge(a.status)}">${a.status}</span></td></tr>`;}).join('')}</tbody>
        </table></div>`;
      break;
    }
    case 'keuangan': {
      const keu = getData('keuangan');
      const peg = getData('pegawai');
      const totG = keu.reduce((s,k)=>s+(k.gaji||0),0);
      const totB = keu.reduce((s,k)=>s+(k.danaBantuan||0),0);
      const totP = keu.reduce((s,k)=>s+(k.danaPembangunan||0),0);
      content.innerHTML = `
        <h2>💰 Laporan Keuangan</h2>
        <div class="laporan-meta">PT. SIPKON Konstruksi · Dicetak: ${now}</div>
        <div class="stats-grid" style="margin:1rem 0">
          ${statCard('💰','stat-icon-green',fmtRp(totG),'Total Gaji')}
          ${statCard('🏛️','stat-icon-blue',fmtRp(totB),'Dana Bantuan')}
          ${statCard('🏗️','stat-icon-orange',fmtRp(totP),'Dana Pembangunan')}
        </div>
        <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Pegawai</th><th>Gaji</th><th>Bantuan</th><th>Pembangunan</th><th>Tanggal</th><th>Keterangan</th></tr></thead>
          <tbody>${keu.map(k=>{const p=peg.find(x=>x.id===k.idPegawai);return`<tr><td>${p?p.nama:'?'}</td><td>${fmtRp(k.gaji)}</td><td>${fmtRp(k.danaBantuan)}</td><td>${fmtRp(k.danaPembangunan)}</td><td>${k.tanggal}</td><td>${k.keterangan}</td></tr>`;}).join('')}</tbody>
        </table></div>`;
      break;
    }
    case 'proyek': {
      const data = getData('proyek');
      content.innerHTML = `
        <h2>🏗️ Laporan Proyek</h2>
        <div class="laporan-meta">PT. SIPKON Konstruksi · Dicetak: ${now} · Total: ${data.length} proyek</div>
        <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Nama Proyek</th><th>Status</th><th>Progress</th><th>Mulai</th><th>Selesai</th><th>Nilai</th></tr></thead>
          <tbody>${data.map(p=>`<tr><td>${p.nama}</td><td><span class="badge ${proyekBadge(p.status)}">${p.status}</span></td><td>${p.progress}%</td><td>${p.mulai}</td><td>${p.selesai}</td><td>${fmtRp(p.nilai)}</td></tr>`).join('')}</tbody>
        </table></div>`;
      break;
    }
    case 'bantuan': {
      const data = getData('pemerintah');
      const tot  = data.reduce((s,p)=>s+(p.nominal||0),0);
      content.innerHTML = `
        <h2>🏛️ Laporan Dana Bantuan Pemerintah</h2>
        <div class="laporan-meta">PT. SIPKON Konstruksi · Dicetak: ${now} · Total: ${fmtRp(tot)}</div>
        <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Instansi</th><th>Jenis Bantuan</th><th>Nominal</th></tr></thead>
          <tbody>${data.map(p=>`<tr><td>${p.instansi}</td><td>${p.jenis}</td><td><strong>${fmtRp(p.nominal)}</strong></td></tr>`).join('')}</tbody>
        </table></div>`;
      break;
    }
  }
}

function exportLaporanPDF(type) {
  generateLaporan(type);
  setTimeout(() => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation:'landscape' });
    const titles = {
      pegawai:'Laporan Pegawai', absensi:'Laporan Absensi',
      keuangan:'Laporan Keuangan', proyek:'Laporan Proyek', bantuan:'Laporan Dana Bantuan'
    };
    doc.setFontSize(16);
    doc.setTextColor(232, 87, 26);
    doc.text('PT. SIPKON Konstruksi', 14, 15);
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(titles[type] || 'Laporan', 14, 25);
    doc.setFontSize(9);
    doc.setTextColor(100,100,100);
    doc.text('Dicetak: ' + new Date().toLocaleString('id-ID'), 14, 32);

    let yPos = 42;
    doc.setFontSize(10);
    doc.setTextColor(0,0,0);

    const lines = getTableLines(type);
    lines.forEach((line, i) => {
      if (yPos > 190) { doc.addPage(); yPos = 20; }
      if (i === 0) { doc.setFont(undefined,'bold'); doc.setFillColor(240,242,245); doc.rect(14, yPos-4, 265, 8, 'F'); }
      else doc.setFont(undefined,'normal');
      doc.text(line, 14, yPos);
      yPos += 9;
    });

    doc.save(`sipkon_${type}_${today()}.pdf`);
    toast('PDF berhasil diunduh!');
  }, 100);
}

function getTableLines(type) {
  switch(type) {
    case 'pegawai': {
      const d = getData('pegawai');
      return ['NIP           Nama                    Jabatan               No HP', ...d.map(p=>`${pad(p.nip,14)}${pad(p.nama,24)}${pad(p.jabatan,22)}${p.noHp}`)];
    }
    case 'absensi': {
      const abs=getData('absensi'), peg=getData('pegawai');
      return ['Pegawai                 Tanggal       Status', ...abs.map(a=>{const p=peg.find(x=>x.id===a.idPegawai);return`${pad(p?p.nama:'?',24)}${pad(a.tanggal,14)}${a.status}`;})];
    }
    case 'keuangan': {
      const keu=getData('keuangan'), peg=getData('pegawai');
      return ['Pegawai                 Gaji              Dana Bantuan      Tanggal', ...keu.map(k=>{const p=peg.find(x=>x.id===k.idPegawai);return`${pad(p?p.nama:'?',24)}${pad(fmtRp(k.gaji),18)}${pad(fmtRp(k.danaBantuan),18)}${k.tanggal}`;})];
    }
    case 'proyek': {
      const d=getData('proyek');
      return ['Nama Proyek                    Status         Progress  Mulai', ...d.map(p=>`${pad(p.nama,31)}${pad(p.status,15)}${pad(p.progress+'%',10)}${p.mulai}`)];
    }
    case 'bantuan': {
      const d=getData('pemerintah');
      return ['Instansi                       Jenis                   Nominal', ...d.map(p=>`${pad(p.instansi,31)}${pad(p.jenis,24)}${fmtRp(p.nominal)}`)];
    }
    default: return [];
  }
}
function pad(str, len) { return String(str||'').padEnd(len).substring(0,len); }

function exportAbsensiPDF() { exportLaporanPDF('absensi'); }

/* ============================================================
   17. EXCEL EXPORT
   ============================================================ */
function exportExcel(type) {
  let data, headers, rows, filename;
  const pegawai = getData('pegawai');

  switch(type) {
    case 'pegawai':
      headers = ['ID','NIP','Nama','Jabatan','No HP','Alamat'];
      rows = getData('pegawai').map(p=>[p.id,p.nip,p.nama,p.jabatan,p.noHp,p.alamat]);
      filename = 'laporan_pegawai';
      break;
    case 'absensi':
      headers = ['ID','Pegawai','Tanggal','Status'];
      rows = getData('absensi').map(a=>{
        const p=pegawai.find(x=>x.id===a.idPegawai);
        return [a.id, p?p.nama:'?', a.tanggal, a.status];
      });
      filename = 'laporan_absensi';
      break;
    case 'keuangan':
      headers = ['ID','Pegawai','Gaji','Dana Bantuan','Dana Pembangunan','Tanggal','Keterangan'];
      rows = getData('keuangan').map(k=>{
        const p=pegawai.find(x=>x.id===k.idPegawai);
        return [k.id, p?p.nama:'?', k.gaji, k.danaBantuan, k.danaPembangunan, k.tanggal, k.keterangan];
      });
      filename = 'laporan_keuangan';
      break;
    case 'bantuan':
      headers = ['ID','Instansi','Jenis Bantuan','Nominal'];
      rows = getData('pemerintah').map(p=>[p.id,p.instansi,p.jenis,p.nominal]);
      filename = 'laporan_bantuan';
      break;
    default:
      toast('Tipe laporan tidak dikenali','error'); return;
  }

  const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Data');
  XLSX.writeFile(wb, `sipkon_${filename}_${today()}.xlsx`);
  toast('Excel berhasil diunduh!');
}

/* ============================================================
   18. FILTER / SEARCH TABLES
   ============================================================ */
function filterTable(tableId, query) {
  const q = query.toLowerCase();
  document.querySelectorAll(`#${tableId} tbody tr`).forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

/* ============================================================
   19. HELPERS
   ============================================================ */
function populatePegawaiSelect(selectId) {
  const sel = document.getElementById(selectId);
  const peg = getData('pegawai');
  sel.innerHTML = peg.map(p => `<option value="${p.id}">${p.nama} (${p.jabatan})</option>`).join('');
}

function fmtRp(n) {
  if (!n && n !== 0) return 'Rp 0';
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}
function fmtRpShort(n) {
  if (!n) return 'Rp 0';
  if (n >= 1e9) return 'Rp ' + (n/1e9).toFixed(1) + 'M';
  if (n >= 1e6) return 'Rp ' + (n/1e6).toFixed(1) + 'jt';
  return fmtRp(n);
}
function today() {
  return new Date().toISOString().split('T')[0];
}
function nowStr() {
  const d = new Date();
  return d.toLocaleDateString('id-ID') + ' ' + d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
}
function statusColor(s) {
  return {Berjalan:'#E8571A',Selesai:'#22C55E',Perencanaan:'#3B82F6',Ditunda:'#EF4444'}[s]||'#6B7280';
}

/* ============================================================
   20. SIDEBAR TOGGLE (MOBILE)
   ============================================================ */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// Close sidebar when clicking outside on mobile
document.addEventListener('click', e => {
  const sidebar = document.getElementById('sidebar');
  const toggle  = document.querySelector('.topbar-toggle');
  if (window.innerWidth <= 900 && sidebar.classList.contains('open')) {
    if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  }
});

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.add('hidden');
  });
});

/* ============================================================
   21. INIT ON LOAD
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initData();

  // Restore session
  const sess = ls('session');
  if (sess) {
    try {
      currentUser = JSON.parse(sess);
      startApp();
    } catch { localStorage.removeItem('session'); }
  }

  // Enter key login
  document.getElementById('loginPassword').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleLogin();
  });
  document.getElementById('loginUsername').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('loginPassword').focus();
  });

  // Set default date inputs
  document.getElementById('absensiTanggal').value = today();
  document.getElementById('keuanganTanggal').value = today();
});

/* ============================================================
   22. DATABASE SCHEMA INFO (untuk referensi backend)
   ============================================================
   
   -- CATATAN: Kode ini adalah implementasi frontend dengan localStorage.
   -- Untuk produksi, gunakan backend Node.js + MySQL berikut:
   
   SQL Schema:
   
   CREATE TABLE users (
     id INT PRIMARY KEY AUTO_INCREMENT,
     username VARCHAR(50) UNIQUE NOT NULL,
     password VARCHAR(255) NOT NULL,
     role ENUM('Administrator','Pegawai','Keuangan','Manajer','IT') NOT NULL,
     nama VARCHAR(100),
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   
   CREATE TABLE pegawai (
     id_pegawai INT PRIMARY KEY AUTO_INCREMENT,
     nip VARCHAR(20) UNIQUE NOT NULL,
     nama VARCHAR(100) NOT NULL,
     alamat TEXT,
     jabatan VARCHAR(50),
     no_hp VARCHAR(20),
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   
   CREATE TABLE absensi (
     id_absensi INT PRIMARY KEY AUTO_INCREMENT,
     id_pegawai INT NOT NULL,
     tanggal DATE NOT NULL,
     status_kehadiran ENUM('Hadir','Izin','Sakit','Alpha') NOT NULL,
     FOREIGN KEY (id_pegawai) REFERENCES pegawai(id_pegawai)
   );
   
   CREATE TABLE keuangan (
     id_keuangan INT PRIMARY KEY AUTO_INCREMENT,
     id_pegawai INT NOT NULL,
     gaji DECIMAL(15,2) DEFAULT 0,
     dana_bantuan DECIMAL(15,2) DEFAULT 0,
     dana_pembangunan DECIMAL(15,2) DEFAULT 0,
     tanggal_transaksi DATE NOT NULL,
     keterangan TEXT,
     FOREIGN KEY (id_pegawai) REFERENCES pegawai(id_pegawai)
   );
   
   CREATE TABLE proyek (
     id_proyek INT PRIMARY KEY AUTO_INCREMENT,
     nama_proyek VARCHAR(200) NOT NULL,
     status_proyek ENUM('Perencanaan','Berjalan','Selesai','Ditunda') DEFAULT 'Perencanaan',
     tanggal_mulai DATE,
     tanggal_selesai DATE,
     progress INT DEFAULT 0,
     nilai_kontrak DECIMAL(20,2) DEFAULT 0,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   
   CREATE TABLE pemerintah (
     id_pemerintah INT PRIMARY KEY AUTO_INCREMENT,
     nama_instansi VARCHAR(200) NOT NULL,
     jenis_bantuan VARCHAR(100),
     nominal_bantuan DECIMAL(20,2) DEFAULT 0,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   
   CREATE TABLE backup_log (
     id_backup INT PRIMARY KEY AUTO_INCREMENT,
     tanggal_backup DATETIME NOT NULL,
     jenis VARCHAR(50),
     keterangan TEXT,
     status ENUM('Sukses','Gagal','Warning') DEFAULT 'Sukses'
   );
   
   -- REST API Endpoints (Node.js + Express):
   -- POST   /api/auth/login
   -- GET    /api/pegawai
   -- POST   /api/pegawai
   -- PUT    /api/pegawai/:id
   -- DELETE /api/pegawai/:id
   -- GET    /api/absensi
   -- POST   /api/absensi
   -- GET    /api/keuangan
   -- POST   /api/keuangan
   -- GET    /api/proyek
   -- POST   /api/proyek
   -- GET    /api/pemerintah
   -- POST   /api/pemerintah
   -- GET    /api/backup
   -- POST   /api/backup/run
   -- GET    /api/laporan/:type
   
   ============================================================ */
