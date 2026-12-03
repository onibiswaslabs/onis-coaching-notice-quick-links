document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const toggleFormBtn = document.getElementById('toggleFormBtn');
  const formContainer = document.getElementById('formContainer');
  const formTitle = document.getElementById('formTitle');
  const cancelBtn = document.getElementById('cancelBtn');

  const siteNameInput = document.getElementById('siteName');
  const siteCategoryInput = document.getElementById('siteCategory');
  const webUrlInput = document.getElementById('webUrl');
  const fbUrlInput = document.getElementById('fbUrl');
  const ytUrlInput = document.getElementById('ytUrl');
  const igUrlInput = document.getElementById('igUrl');
  const ttUrlInput = document.getElementById('ttUrl');
  const waUrlInput = document.getElementById('waUrl');
  const addBtn = document.getElementById('addBtn');

  const linkList = document.getElementById('linkList');
  const searchInput = document.getElementById('searchInput');
  const catTabs = document.querySelectorAll('.cat-tab');

  const exportBtn = document.getElementById('exportBtn');
  const importBtn = document.getElementById('importBtn');
  const importFile = document.getElementById('importFile');

  let savedLinks = [];
  let currentCategory = 'ALL';
  let editingId = null; // null হলে নতুন এন্ট্রি, সংখ্যা হলে ওই ID-এর এন্ট্রি এডিট হবে

  const sunSVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
  const moonSVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

  const icons = {
    web: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    fb: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>`,
    yt: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    ig: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    tt: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
    wa: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
    edit: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,
    trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`
  };

  function applyTheme(isDark) {
    if (isDark) {
      document.body.classList.add('dark-mode');
      themeToggleBtn.innerHTML = sunSVG;
    } else {
      document.body.classList.remove('dark-mode');
      themeToggleBtn.innerHTML = moonSVG;
    }
  }

  chrome.storage.local.get(['darkMode', 'noticeLinks'], (result) => {
    applyTheme(Boolean(result.darkMode));
    if (result.noticeLinks) {
      savedLinks = result.noticeLinks;
    }
    applyFilters();
  });

  themeToggleBtn.addEventListener('click', () => {
    const isDarkNow = !document.body.classList.contains('dark-mode');
    applyTheme(isDarkNow);
    chrome.storage.local.set({ darkMode: isDarkNow });
  });

  function clearInputs() {
    siteNameInput.value = '';
    siteCategoryInput.value = 'সরকারি/বোর্ড';
    webUrlInput.value = '';
    fbUrlInput.value = '';
    ytUrlInput.value = '';
    igUrlInput.value = '';
    ttUrlInput.value = '';
    waUrlInput.value = '';
  }

  function openAddForm() {
    editingId = null;
    formTitle.textContent = '➕ নতুন প্রতিষ্ঠান যুক্ত করুন';
    addBtn.textContent = '✓ সেভ করুন';
    clearInputs();
    formContainer.classList.add('show');
    toggleFormBtn.style.display = 'none';
    siteNameInput.focus();
  }

  function openEditForm(item) {
    editingId = item.id;
    formTitle.textContent = '✏️ তথ্য এডিট করুন';
    addBtn.textContent = '✓ আপডেট করুন';

    siteNameInput.value = item.name || '';
    siteCategoryInput.value = item.category || 'সরকারি/বোর্ড';
    webUrlInput.value = item.web || '';
    fbUrlInput.value = item.fb || '';
    ytUrlInput.value = item.yt || '';
    igUrlInput.value = item.ig || '';
    ttUrlInput.value = item.tt || '';
    waUrlInput.value = item.wa || '';

    formContainer.classList.add('show');
    toggleFormBtn.style.display = 'none';
    siteNameInput.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeForm() {
    editingId = null;
    formContainer.classList.remove('show');
    toggleFormBtn.style.display = 'flex';
    clearInputs();
  }

  toggleFormBtn.addEventListener('click', openAddForm);
  cancelBtn.addEventListener('click', closeForm);

  function formatUrl(url) {
    if (!url) return '';
    url = url.trim();
    if (!/^https?:\/\//i.test(url)) {
      return 'https://' + url;
    }
    return url;
  }

  function formatWhatsApp(val) {
    if (!val) return '';
    val = val.trim();
    if (/^https?:\/\//i.test(val)) return val;
    const digitsOnly = val.replace(/[^0-9]/g, '');
    if (digitsOnly.length >= 8) {
      const normalized = digitsOnly.startsWith('01') ? '88' + digitsOnly : digitsOnly;
      return `https://wa.me/${normalized}`;
    }
    return formatUrl(val);
  }

  addBtn.addEventListener('click', () => {
    const name = siteNameInput.value.trim();
    const category = siteCategoryInput.value;
    const web = formatUrl(webUrlInput.value);
    const fb = formatUrl(fbUrlInput.value);
    const yt = formatUrl(ytUrlInput.value);
    const ig = formatUrl(igUrlInput.value);
    const tt = formatUrl(ttUrlInput.value);
    const wa = formatWhatsApp(waUrlInput.value);

    if (!name) {
      alert('অনুগ্রহ করে প্রতিষ্ঠানের নাম লিখুন!');
      siteNameInput.focus();
      return;
    }
    if (!web && !fb && !yt && !ig && !tt && !wa) {
      alert('অন্তত একটি ওয়েবসাইট বা সোশ্যাল লিংক/নম্বর দিন!');
      return;
    }

    if (editingId !== null) {
      // বিদ্যমান এন্ট্রি আপডেট করা
      savedLinks = savedLinks.map(item =>
        item.id === editingId
          ? { ...item, name, category, web, fb, yt, ig, tt, wa }
          : item
      );
    } else {
      // নতুন এন্ট্রি যুক্ত করা
      const newEntry = {
        id: Date.now(),
        name,
        category,
        web,
        fb,
        yt,
        ig,
        tt,
        wa
      };
      savedLinks.unshift(newEntry);
    }

    chrome.storage.local.set({ noticeLinks: savedLinks }, () => {
      closeForm();
      applyFilters();
    });
  });

  function applyFilters() {
    const query = searchInput.value.toLowerCase().trim();
    const filtered = savedLinks.filter(item => {
      const matchesCat = (currentCategory === 'ALL') || (item.category === currentCategory);
      const matchesQuery = item.name.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
    renderList(filtered);
  }

  function renderList(links) {
    linkList.innerHTML = '';
    if (links.length === 0) {
      linkList.innerHTML = `<div class="empty-msg">কোনো তথ্য পাওয়া যায়নি।<br>"নতুন প্রতিষ্ঠান যুক্ত করুন" বাটনে ক্লিক করে লিংক যোগ করুন।</div>`;
      return;
    }

    links.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'link-item';

      let socialButtons = '';
      if (item.web) socialButtons += `<a href="${item.web}" target="_blank" class="social-btn btn-web" title="Website">${icons.web}</a>`;
      if (item.fb) socialButtons += `<a href="${item.fb}" target="_blank" class="social-btn btn-fb" title="Facebook">${icons.fb}</a>`;
      if (item.yt) socialButtons += `<a href="${item.yt}" target="_blank" class="social-btn btn-yt" title="YouTube">${icons.yt}</a>`;
      if (item.ig) socialButtons += `<a href="${item.ig}" target="_blank" class="social-btn btn-ig" title="Instagram">${icons.ig}</a>`;
      if (item.tt) socialButtons += `<a href="${item.tt}" target="_blank" class="social-btn btn-tt" title="TikTok">${icons.tt}</a>`;
      if (item.wa) socialButtons += `<a href="${item.wa}" target="_blank" class="social-btn btn-wa" title="WhatsApp">${icons.wa}</a>`;

      li.innerHTML = `
        <div class="item-top">
          <div class="item-info">
            <span class="site-name">${item.name}</span>
            <span class="cat-badge">${item.category || 'সাধারণ'}</span>
          </div>
        </div>
        <div class="actions-row">
          ${socialButtons}
          <div class="item-controls">
            <button class="edit-btn" data-id="${item.id}" title="এডিট করুন">${icons.edit}</button>
            <button class="del-btn" data-id="${item.id}" title="মুছে ফেলুন">${icons.trash}</button>
          </div>
        </div>
      `;

      linkList.appendChild(li);
    });

    // এডিট বাটনের ইভেন্ট
    document.querySelectorAll('.edit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const button = e.target.closest('.edit-btn');
        const idToEdit = Number(button.getAttribute('data-id'));
        const targetItem = savedLinks.find(item => item.id === idToEdit);
        if (targetItem) {
          openEditForm(targetItem);
        }
      });
    });

    // ডিলিট বাটনের ইভেন্ট
    document.querySelectorAll('.del-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const button = e.target.closest('.del-btn');
        const idToDelete = Number(button.getAttribute('data-id'));
        if (confirm('আপনি কি এটি তালিকা থেকে মুছে ফেলতে চান?')) {
          if (editingId === idToDelete) {
            closeForm();
          }
          savedLinks = savedLinks.filter(item => item.id !== idToDelete);
          chrome.storage.local.set({ noticeLinks: savedLinks }, () => {
            applyFilters();
          });
        }
      });
    });
  }

  searchInput.addEventListener('input', applyFilters);

  catTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      catTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.getAttribute('data-cat');
      applyFilters();
    });
  });

  // ব্যাকআপ এক্সপোর্ট
  exportBtn.addEventListener('click', () => {
    if (savedLinks.length === 0) {
      alert('ব্যাকআপ নেওয়ার মতো কোনো ডেটা নেই!');
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(savedLinks, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "notice_links_backup.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  // ব্যাকআপ ইমপোর্ট
  importBtn.addEventListener('click', () => importFile.click());
  importFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);
        if (Array.isArray(importedData)) {
          savedLinks = importedData;
          chrome.storage.local.set({ noticeLinks: savedLinks }, () => {
            applyFilters();
            alert('ব্যাকআপ সফলভাবে রিস্টোর হয়েছে!');
          });
        } else {
          alert('সঠিক ব্যাকআপ ফাইল সিলেক্ট করুন!');
        }
      } catch (err) {
        alert('ফাইলটি পড়া যাচ্ছে না!');
      }
    };
    reader.readAsText(file);
  });
});