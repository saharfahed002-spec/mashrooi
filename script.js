// منصة مشروعي - الإصدار الرابع (v4)
// شاشة تسجيل دخول إجبارية عند فتح التطبيق:
// 1. العميل: يسجل اسمه فقط -> دخول التطبيق -> واجهة العميل
// 2. صاحب مشروع: الاسم + اليوزر + البريد الإلكتروني + كلمة المرور + كلمة/رمز استرجاع البريد الإلكتروني -> دخول التطبيق -> واجهة صاحب المشروع
// 3. الإدارة: الاسم + كلمة مرور لوحة الإدارة -> دخول التطبيق -> واجهة الإدارة

const CATEGORIES = [
  { id: 'food', name: 'المأكولات والحلويات', icon: 'https://i.postimg.cc/7ZmP1PG4/aa602e047c710c1dab9b576120516019.jpg' },
  { id: 'handmade', name: 'الأعمال اليدوية', icon: 'https://i.postimg.cc/L8T5yBWk/3003185e2d72125e9c6cd75ddaa8c2f1.jpg' },
  { id: 'perfume', name: 'العطور والبخور', icon: 'https://i.postimg.cc/447KJcKy/c8385a5606e7cb70b734de678455c0eb.jpg' },
  { id: 'fashion', name: 'الملابس', icon: 'https://i.postimg.cc/4NR3sSRk/838a8b01d141ef532a9a9eb0a3756f43.jpg' },
  { id: 'beauty', name: 'العناية', icon: 'https://i.postimg.cc/mrm49m5K/511f93d9677092391a4667a8106f8991.jpg' },
  { id: 'gifts', name: 'الهدايا والتوزيعات', icon: 'https://i.postimg.cc/gJw0292N/504c09bff2bba3d901fb0f7197a39e2d.jpg' },
  { id: 'other', name: 'أخرى', icon: './assets/cat-other.png' }
];

function renderCategoryIcon(catOrIcon, altText = '') {
  const val = typeof catOrIcon === 'object' && catOrIcon ? catOrIcon.icon : catOrIcon;
  const label = altText || (typeof catOrIcon === 'object' && catOrIcon ? catOrIcon.name : '');
  if (typeof val === 'string' && (/^https?:\/\//i.test(val) || val.startsWith('./') || val.startsWith('assets/') || val.startsWith('data:image/'))) {
    return `<img src="${val}" alt="${label}" class="cat-icon-img" loading="lazy" />`;
  }
  return `<span>${val || '✨'}</span>`;
}


const DEFAULT_DATA = {
  loggedIn: false,
  role: 'customer', // customer | seller | admin
  userName: '',
  sellerTab: 'profile', // profile | publish | products
  darkMode: false,
  quickChip: 'all',
  selectedCategory: 'all',
  activeSellerStoreId: 's1',
  adminPassword: 'admin123',
  sellerAccounts: [
    {
      name: 'مطبخ أم سالم المنزلي',
      username: '@um_salem_kitchen',
      email: 'umsalem@mashrooi.ye',
      password: '123',
      recoveryWord: 'صنعاء',
      storeId: 's1'
    }
  ],
  governorates: [
    { name: 'صنعاء', active: true },
    { name: 'عدن', active: true },
    { name: 'تعز', active: true },
    { name: 'إب', active: true },
    { name: 'حضرموت', active: true },
    { name: 'الحديدة', active: true },
    { name: 'ذمار', active: true },
    { name: 'مأرب', active: true },
    { name: 'البيضاء', active: true },
    { name: 'لحج', active: true },
    { name: 'أبين', active: true },
    { name: 'شبوة', active: true },
    { name: 'المهرة', active: true },
    { name: 'حجة', active: true },
    { name: 'عمران', active: true },
    { name: 'صعدة', active: true },
    { name: 'المحويت', active: true },
    { name: 'ريمة', active: true },
    { name: 'الضالع', active: true },
    { name: 'الجوف', active: true },
    { name: 'سقطرى', active: true }
  ],
  favorites: ['p1', 'p3'],
  cart: [],
  stores: [
    {
      id: 's1',
      slug: 'um-salem-kitchen',
      name: 'مطبخ أم سالم المنزلي',
      handle: '@um_salem_kitchen',
      icon: '🍰',
      avatarUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80',
      cover: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
      promoTitle: 'خصم 15% على كيك المناسبات والحلويات اليمنية هذا الأسبوع',
      promoBadge: 'ينتهي العرض خلال 4 أيام',
      description: 'أشهى الكيكات والمعجنات والحلويات المنزلية الطازجة حسب الطلب.',
      gov: 'صنعاء',
      city: 'حدة',
      whatsapp: '967770000111',
      category: 'food',
      approved: true,
      paused: false,
      featured: true,
      womenLed: true,
      deliveryFee: 1000,
      deliveryNote: 'توصيل خلال 3 ساعات داخل صنعاء بإدارة المتجر',
      rating: 4.9,
      visitors: 0
    },
    {
      id: 's2',
      slug: 'aden-oud-house',
      name: 'دار عدن للبخور والعطور',
      handle: '@aden_oud_house',
      icon: '🪔',
      avatarUrl: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=300&q=80',
      cover: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=800&q=80',
      promoTitle: 'تشكيلة البخور العدني الملكي الفاخر بعبوات هدايا',
      promoBadge: 'متجر معتمد • توصيل سريع',
      description: 'بخور عدني أصلي، معطرات منزلية، وعطور شرقية مركبة بعناية.',
      gov: 'عدن',
      city: 'كريتر',
      whatsapp: '967770000222',
      category: 'perfume',
      approved: true,
      paused: false,
      featured: true,
      womenLed: true,
      deliveryFee: 1200,
      deliveryNote: 'توصيل لجميع مديريات عدن وشحن للمحافظات',
      rating: 4.8,
      visitors: 0
    },
    {
      id: 's3',
      slug: 'taiz-crochet-art',
      name: 'أنامل تعز للكروشيه والتطريز',
      handle: '@taiz_crochet',
      icon: '🧶',
      avatarUrl: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=300&q=80',
      cover: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80',
      promoTitle: 'حقائب ومفارش كروشيه يدوية بتصاميم عصرية',
      promoBadge: 'أسر منتجة • حجز مسبق',
      description: 'مشغولات كروشيه وتطريز يدوي عالي الدقة مع إمكانية تفصيل الألوان.',
      gov: 'تعز',
      city: 'المدينة',
      whatsapp: '967770000333',
      category: 'handmade',
      approved: true,
      paused: false,
      featured: false,
      womenLed: true,
      deliveryFee: 800,
      deliveryNote: 'التوصيل داخل تعز أو عبر مكاتب النقل للمحافظات',
      rating: 4.7,
      visitors: 0
    }
  ],
  products: [
    {
      id: 'p1',
      storeId: 's1',
      name: 'كيكة العسل واللوز المنزلية',
      category: 'food',
      price: 6500,
      oldPrice: 7500,
      stock: 8,
      preorder: true,
      prepTime: '24 ساعة',
      options: ['حجم وسط (8 أشخاص)', 'حجم عائلي (14 شخص)'],
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
      description: 'كيكة منزلية هشة محضرة بمكونات طازجة وعسل يمني طبيعي.',
      trending: true,
      hidden: false
    },
    {
      id: 'p2',
      storeId: 's2',
      name: 'بخور عدني ملكي فاخر (علبة كبيرة)',
      category: 'perfume',
      price: 8000,
      oldPrice: 9500,
      stock: 3,
      preorder: false,
      prepTime: 'جاهز للتسليم',
      options: ['رائحة العود والعنبر', 'رائحة المسك الملكي'],
      image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=600&q=80',
      description: 'بخور عدني معتق بخلطة منزلية خاصة يدوم طويلاً.',
      trending: true,
      hidden: false
    },
    {
      id: 'p3',
      storeId: 's3',
      name: 'حقيبة يد كروشيه بخيوط قطنية',
      category: 'handmade',
      price: 5500,
      oldPrice: null,
      stock: 4,
      preorder: true,
      prepTime: '48 ساعة',
      options: ['بيج رملي', 'أخضر زيتوني', 'أسود كلاسيكي'],
      image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80',
      description: 'حقيبة كروشيه مشغولة يدويًا بإتقان عالٍ ومبطنة من الداخل.',
      trending: true,
      hidden: false
    }
  ]
};

let state = JSON.parse(localStorage.getItem('mashrooi_state_v4')) || DEFAULT_DATA;
let currentPage = 'home';
let selectedLoginRole = 'customer';

function saveState() {
  localStorage.setItem('mashrooi_state_v4', JSON.stringify(state));
  if (typeof applyFontPrefs === 'function') applyFontPrefs();
  updateBadges();
}

function formatYER(amount) {
  return Number(amount).toLocaleString('ar-YE') + ' ر.ي';
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 2600);
}

function updateBadges() {
  const totalCart = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const cartBadge = document.getElementById('cartCount');
  if (cartBadge) cartBadge.textContent = totalCart;
  const drawerCartBadge = document.getElementById('drawerCartBadge');
  if (drawerCartBadge) drawerCartBadge.textContent = totalCart;
  const roleLabel = state.role === 'customer' ? 'العميل' : state.role === 'seller' ? 'صاحب مشروع' : 'الإدارة';
  const badge = document.getElementById('activeSessionBadge');
  if (badge) {
    badge.textContent = state.userName ? `${roleLabel}: ${state.userName}` : 'من بيتك إلى كل اليمن';
  }
}

function selectLoginRole(role) {
  selectedLoginRole = role;
  document.getElementById('roleChoiceCustomer').classList.toggle('active', role === 'customer');
  document.getElementById('roleChoiceSeller').classList.toggle('active', role === 'seller');
  document.getElementById('roleChoiceAdmin').classList.toggle('active', role === 'admin');

  document.getElementById('loginFormCustomer').classList.toggle('hidden', role !== 'customer');
  document.getElementById('loginFormSeller').classList.toggle('hidden', role !== 'seller');
  document.getElementById('loginFormAdmin').classList.toggle('hidden', role !== 'admin');
}

function completeLoginAndEnter(role, displayName, targetPage = 'home') {
  state.loggedIn = true;
  state.role = role;
  state.userName = displayName;
  saveState();
  syncEntryVisibility();
  navigateTo(targetPage);
  showToast(`أهلًا بك ${displayName} في تطبيق مشروعي`);
}

function submitCustomerLogin() {
  const name = document.getElementById('custLoginName').value.trim();
  if (!name) {
    showToast('يرجى إدخال اسم العميل أولًا');
    return;
  }
  completeLoginAndEnter('customer', name, 'home');
}

function submitSellerLogin() {
  const name = document.getElementById('sellerLoginName').value.trim();
  let username = document.getElementById('sellerLoginUser').value.trim();
  const email = document.getElementById('sellerLoginEmail').value.trim();
  const password = document.getElementById('sellerLoginPass').value.trim();
  const recoveryWord = document.getElementById('sellerLoginRecovery').value.trim();
  const phone = (document.getElementById('sellerLoginPhone')?.value || '').trim();

  if (!name || !username || !email || !password || !recoveryWord || !phone) {
    showToast('يرجى تعبئة الاسم، اليوزر، البريد الإلكتروني، كلمة المرور، كلمة استرجاع البريد، ورقم الهاتف');
    return;
  }

  if (!username.startsWith('@')) username = '@' + username;

  // ربط أو إنشاء حساب صاحب المشروع والمتجر
  let acc = state.sellerAccounts.find(a => a.email.toLowerCase() === email.toLowerCase());
  if (!acc) {
    const storeId = 's' + Date.now();
    const newStore = {
      id: storeId,
      slug: 'store-' + Math.floor(100 + Math.random() * 900),
      name,
      handle: username,
      icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" />',
      avatarUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
      cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
      promoTitle: `أهلاً بكم في متجر ${name} على منصة مشروعي`,
      promoBadge: 'مشروع جديد',
      description: `حساب المتجر ${username} المرتبط بالبريد ${email}`,
      gov: 'صنعاء',
      city: 'المركز',
      whatsapp: phone || '967770000999',
      category: 'local',
      approved: true,
      paused: false,
      featured: false,
      womenLed: true,
      deliveryFee: null,
      deliveryNote: '',
      rating: 5.0,
      visitors: 0
    };
    state.stores.unshift(newStore);
    acc = { name, username, email, password, recoveryWord, phone, storeId };
    state.sellerAccounts.push(acc);
  } else {
    acc.name = name;
    acc.username = username;
    acc.password = password;
    acc.recoveryWord = recoveryWord;
    acc.phone = phone;
    const st = state.stores.find(s => s.id === acc.storeId);
    if (st) {
      st.name = name;
      st.handle = username;
      if (phone) st.whatsapp = phone;
    }
  }

  state.activeSellerStoreId = acc.storeId;
  state.sellerTab = 'profile';
  state.role = 'seller';
  state.loggedIn = true;
  state.userName = name;
  saveState();
  syncSellerAccountToSupabase(acc);
  const activeSt = state.stores.find(s => s.id === acc.storeId);
  if (activeSt) syncStoreToSupabase(activeSt);
  completeLoginAndEnter('seller', name, 'account');
}

function toggleAdminLoginPassVisibility() {
  const input = document.getElementById('adminLoginPass');
  const btn = document.getElementById('toggleAdminPassBtn');
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  if (btn) btn.textContent = isHidden ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور';
}

function submitAdminLogin() {
  const name = document.getElementById('adminLoginName').value.trim();
  const pass = document.getElementById('adminLoginPass').value.trim();

  if (!name) {
    showToast('يرجى إدخال اسم الإدارة');
    return;
  }
  if (pass !== state.adminPassword) {
    showToast('كلمة مرور لوحة الإدارة غير صحيحة');
    return;
  }
  completeLoginAndEnter('admin', name, 'account');
}

function openSellerRecoveryModal() {
  const modal = document.getElementById('recoveryModal');
  modal.innerHTML = `
    <h3 style="margin-bottom:6px;">🔐 استرجاع حساب صاحب المشروع عبر البريد</h3>
    <p style="font-size:12px;color:var(--text-muted);margin-bottom:12px;">
      أدخل البريد الإلكتروني وكلمة/رمز الاسترجاع لاستعادة بيانات الدخول وتعيين كلمة مرور جديدة.
    </p>
    <div class="form-group">
      <label>البريد الإلكتروني</label>
      <input id="recEmail" type="email" class="form-control" placeholder="store@example.com" />
    </div>
    <div class="form-group">
      <label>كلمة / رمز الاسترجاع للبريد الإلكتروني</label>
      <input id="recWord" class="form-control" placeholder="أدخل كلمة الاسترجاع" />
    </div>
    <div class="form-group">
      <label>كلمة المرور الجديدة</label>
      <input id="recNewPass" type="password" class="form-control" placeholder="كلمة المرور الجديدة" />
    </div>
    <div class="card-actions">
      <button class="btn btn-primary" onclick="processSellerRecovery()">تأكيد الاسترجاع</button>
      <button class="btn btn-outline" onclick="hideModals()">إغلاق</button>
    </div>
  `;
  showModal('recoveryModal');
}

function processSellerRecovery() {
  const email = document.getElementById('recEmail').value.trim().toLowerCase();
  const word = document.getElementById('recWord').value.trim();
  const newPass = document.getElementById('recNewPass').value.trim();

  const acc = state.sellerAccounts.find(a => a.email.toLowerCase() === email);
  if (!acc) {
    showToast('لم يتم العثور على حساب مسجل بهذا البريد الإلكتروني');
    return;
  }
  if (!word || acc.recoveryWord !== word) {
    showToast('كلمة استرجاع البريد الإلكتروني غير صحيحة');
    return;
  }
  if (!newPass) {
    showToast('يرجى إدخال كلمة مرور جديدة');
    return;
  }

  acc.password = newPass;
  saveState();
  syncSellerAccountToSupabase(acc);
  hideModals();
  document.getElementById('sellerLoginEmail').value = acc.email;
  document.getElementById('sellerLoginUser').value = acc.username;
  document.getElementById('sellerLoginName').value = acc.name;
  document.getElementById('sellerLoginRecovery').value = acc.recoveryWord;
  if (document.getElementById('sellerLoginPhone')) document.getElementById('sellerLoginPhone').value = acc.phone || '';
  document.getElementById('sellerLoginPass').value = newPass;
  showToast('تم استرجاع الحساب وتحديث كلمة المرور بنجاح ✅');
}

function logoutToGate() {
  state.loggedIn = false;
  saveState();
  syncEntryVisibility();
}

function syncEntryVisibility() {
  const gate = document.getElementById('loginGateScreen');
  const app = document.getElementById('app');
  if (!state.loggedIn) {
    gate.classList.remove('hidden');
    app.classList.add('hidden');
    selectLoginRole(selectedLoginRole);
  } else {
    gate.classList.add('hidden');
    app.classList.remove('hidden');
  }
}

async function syncAllWithSupabaseManual() {
  showToast('جاري مزامنة البيانات...');
  try {
    if (typeof loadStoresFromSupabase === 'function') await loadStoresFromSupabase();
    if (typeof loadProductsFromSupabase === 'function') await loadProductsFromSupabase();
    if (typeof loadOrdersFromSupabase === 'function') await loadOrdersFromSupabase();
    if (typeof renderCurrentPage === 'function') renderCurrentPage();
    updateBadges();
    showToast('تمت مزامنة البيانات بنجاح ✅');
  } catch (e) {
    showToast('تم تحديث العرض المحلي');
  }
}

function resetAppPreferencesSafe() {
  closeSidebar();
  try {
    localStorage.removeItem('mashrooi_app_prefs_v1');
    if (typeof setFontChoice === 'function') setFontChoice('iphone_v2');
    if (typeof setFontScale === 'function') setFontScale(0.92);
    if (state && state.darkMode) {
      state.darkMode = false;
      document.body.classList.remove('dark-mode');
      saveState();
      syncDrawerThemeLabel();
    }
    showToast('تمت إعادة ضبط إعدادات المظهر والخط ✅');
  } catch (e) {
    showToast('تعذرت إعادة الضبط');
  }
}

function toggleDarkMode() {
  state.darkMode = !state.darkMode;
  document.body.classList.toggle('dark-mode', state.darkMode);
  document.getElementById('darkModeBtn').textContent = state.darkMode ? '☀️' : '🌙';
  saveState();
}

function populateGovernoratesSelect() {
  const select = document.getElementById('govFilter');
  if (!select) return;
  const activeGovs = state.governorates.filter(g => g.active);
  select.innerHTML = `<option value="all">كل المحافظات (${activeGovs.length})</option>` +
    activeGovs.map(g => `<option value="${g.name}">${g.name}</option>`).join('');
}

function navigateTo(page) {
  currentPage = page;
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === page);
  });
  if (page === 'home') renderHome();
  else if (page === 'categories') renderCategoriesPage();
  else if (page === 'stores') renderStoresPage();
  else if (page === 'favorites') renderFavoritesPage();
  else if (page === 'cart') renderCartPage();
  else if (page === 'account') renderAccountPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setQuickChip(chip, btn) {
  state.quickChip = chip;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  if (currentPage !== 'home') navigateTo('home');
  else renderHome();
}

function getApprovedStores() {
  return state.stores.filter(s => s.approved && !s.paused);
}

function renderStoreAvatar(store, cls = 'play-store-icon') {
  if (store.avatarUrl) {
    return `<div class="${cls}"><img src="${store.avatarUrl}" alt="${store.name}" /></div>`;
  }
  return `<div class="${cls}">${store.icon || '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" />'}</div>`;
}


// نظام توثيق حسابات أصحاب المشاريع والمتاجر (بالتواصل مع الدعم الفني وتفعيل الدعم بعد الدفع)
const VERIFICATION_PLANS = [
  {
    id: 'weekly',
    title: 'توثيق أسبوع',
    priceYER: 500,
    durationLabel: 'لمدة أسبوع واحد (7 أيام)',
    badgeText: 'موثق • أسبوع'
  },
  {
    id: 'monthly',
    title: 'توثيق شهر',
    priceYER: 1200,
    durationLabel: 'لمدة شهر واحد (30 يوم)',
    badgeText: 'موثق • شهر'
  },
  {
    id: 'quarterly',
    title: 'توثيق 3 شهور',
    priceYER: 3000,
    durationLabel: 'لمدة 3 شهور (90 يوم)',
    badgeText: 'موثق • 3 شهور'
  },
  {
    id: 'yearly',
    title: 'توثيق سنه',
    priceYER: 5700,
    durationLabel: 'لمدة سنة كاملة (365 يوم)',
    badgeText: 'موثق • سنة'
  }
];

function getStoreVerificationStatus(store) {
  if (!store || !store.verification || !store.verification.verified) {
    return { active: false, planLabel: '', expiresAt: null };
  }
  const v = store.verification;
  const planId = v.planId || 'weekly';
  const startTs = v.verifiedAt ? new Date(v.verifiedAt).getTime() : Date.now();
  const daysMap = { weekly: 7, monthly: 30, quarterly: 90, yearly: 365 };
  const labelMap = {
    weekly: 'توثيق أسبوع',
    monthly: 'توثيق شهر',
    quarterly: 'توثيق 3 شهور',
    yearly: 'توثيق سنه'
  };
  const days = daysMap[planId] || 7;
  const expTs = v.expiresAt ? new Date(v.expiresAt).getTime() : (startTs + days * 24 * 60 * 60 * 1000);
  if (Date.now() <= expTs) {
    return {
      active: true,
      planLabel: labelMap[planId] || v.planLabel || 'موثق',
      expiresAt: new Date(expTs).toLocaleDateString('ar-YE'),
      verifiedAt: v.verifiedAt
    };
  }
  return { active: false, planLabel: 'منتهي', expiresAt: new Date(expTs).toLocaleDateString('ar-YE'), expired: true };
}

function renderStoreVerifiedBadge(store, size = 16) {
  const status = getStoreVerificationStatus(store);
  if (!status.active) return '';
  return `<span class="store-verified-mark" aria-label="حساب موثق" title="موثق"><svg class="insta-verified-badge" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="var(--primary)" d="M12 1.2l2.58 1.62 3.04-.27 1.33 2.74 2.74 1.33-.27 3.04L22.8 12l-1.62 2.58.27 3.04-2.74 1.33-1.33 2.74-3.04-.27L12 22.8l-2.58-1.62-3.04.27-1.33-2.74-2.74-1.33.27-3.04L1.2 12l1.62-2.58-.27-3.04 2.74-1.33 1.33-2.74 3.04.27L12 1.2z"/><path fill="#FFFFFF" d="M10.45 15.6l-3.1-3.1 1.4-1.4 1.7 1.7 4.45-4.45 1.4 1.4-5.85 5.85z"/></svg></span>`;
}

function openAccountVerificationModal(storeId) {
  closeSidebar();
  const store = state.stores.find(s => s.id === (storeId || state.activeSellerStoreId)) || state.stores[0];
  if (!store) return;
  const status = getStoreVerificationStatus(store);
  const currentPlanId = (store.verification && store.verification.planId) || pendingSelectedVerifyPlan || 'monthly';
  const supportEmail = 'saharfahed02@gmail.com';
  const isAdmin = state.role === 'admin';

  const bodyHtml = `
    <div class="verify-account-box">
      <div class="verify-account-top">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${store.name}</strong>
            ${renderStoreVerifiedBadge(store, 17)}
          </div>
          <small style="color:var(--text-muted);">${store.handle || ''} • ${store.gov}</small>
        </div>
      </div>
      <p style="font-size:12px;color:var(--text-muted);margin-top:8px;line-height:1.6;">
        اختر باقة التوثيق وتواصل مع الدعم الفني لإتمام الدفع، وسيتم تفعيل شارة التوثيق مباشرة من لوحة الإدارة بعد تأكيد الدفع.
      </p>
    </div>

    <div class="verify-plans-grid" id="verifyPlansGrid">
      ${VERIFICATION_PLANS.map(plan => `
        <button type="button" class="verify-plan-card ${currentPlanId === plan.id ? 'selected' : ''}" data-plan="${plan.id}" onclick="selectVerifyPlanCard('${plan.id}')">
          <div class="verify-plan-title">${plan.title}</div>
          <div class="verify-plan-price">${plan.priceYER.toLocaleString('ar-YE')} ريال</div>
          <div class="verify-plan-sub">${plan.durationLabel}</div>
        </button>
      `).join('')}
    </div>

    <div class="panel" style="padding:12px;margin-top:12px;margin-bottom:${isAdmin ? '12px' : '0'};">
      <div style="font-weight:800;font-size:13px;margin-bottom:6px;">التواصل مع الدعم الفني للتوثيق:</div>
      <p style="font-size:12px;color:var(--text-muted);line-height:1.6;margin-bottom:10px;">
        لا يمكن للمستخدم توثيق حسابه بنفسه؛ بعد اختيار الباقة والدفع راسل الدعم الفني ليتم توثيق الحساب من لوحة الإدارة فورًا.
      </p>
      <div class="card-actions">
        <button type="button" class="btn btn-whatsapp" onclick="contactSupportForVerification('${store.id}')">💬 مراسلة الدعم الفني</button>
        <a class="btn btn-outline" href="mailto:${supportEmail}?subject=${encodeURIComponent('طلب توثيق حساب: ' + store.name)}">✉️ بريد الدعم الفني</a>
      </div>
    </div>

    ${isAdmin ? `
      <div class="panel" style="padding:12px;margin-bottom:0;background:var(--primary-light);">
        <div style="font-weight:800;font-size:13px;color:var(--primary-dark);margin-bottom:6px;">
          لوحة الإدارة — توثيق الحساب بعد الدفع
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <select id="supportVerifyPlanSelect" class="form-control" style="flex:1;min-width:160px;">
            <option value="monthly" ${currentPlanId === 'monthly' ? 'selected' : ''}>توثيق شهر (600 ريال)</option>
            <option value="lifetime" ${currentPlanId === 'lifetime' ? 'selected' : ''}>توثيق مدى الحياة (1,500 ريال)</option>
          </select>
          <button type="button" class="btn btn-primary" onclick="supportApproveStoreVerification('${store.id}')">✓ توثيق الحساب الآن</button>
          ${status.active ? `<button type="button" class="btn btn-outline" onclick="revokeStoreVerification('${store.id}')">إلغاء التوثيق</button>` : ''}
        </div>
      </div>
    ` : ''}
  `;
  showInfoPopup('توثيق حساب', bodyHtml);
}

let pendingSelectedVerifyPlan = 'monthly';
function selectVerifyPlanCard(planId) {
  pendingSelectedVerifyPlan = planId;
  document.querySelectorAll('.verify-plan-card').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.plan === planId);
  });
  const sel = document.getElementById('supportVerifyPlanSelect');
  if (sel) sel.value = planId;
}

function contactSupportForVerification(storeId) {
  const store = state.stores.find(s => s.id === storeId) || state.stores[0];
  const plan = VERIFICATION_PLANS.find(p => p.id === pendingSelectedVerifyPlan) || VERIFICATION_PLANS[0];
  const msg = `مرحبًا فريق الدعم الفني في منصة مشروعي، أرغب بتوثيق حسابي بعد سداد الرسوم:
• اسم الحساب/المتجر: ${store.name}
• المعرّف: ${store.handle || ''}
• المحافظة: ${store.gov}
• باقة التوثيق: ${plan.title} (${plan.priceYER} ريال)`;
  const supportPhone = '967781604308';
  window.open(`https://wa.me/${supportPhone}?text=${encodeURIComponent(msg)}`, '_blank');
}


// ربط منصة مشروعي بقاعدة Supabase السحابية
const SUPABASE_URL = "https://uorvitraeqtevkdrwiva.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_NGYPaSw16Tasco5d3B1IbA_1kgqX8UK";
const supabaseClient = (window.supabase && typeof window.supabase.createClient === "function")
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;
window.supabaseClient = supabaseClient;

async function uploadImageToSupabaseStorage(file, folder = "general") {
  if (!file) return "";
  if (!supabaseClient) {
    return await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = e => resolve(e.target.result || "");
      reader.readAsDataURL(file);
    });
  }
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const filePath = `${folder}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext || "jpg"}`;
  const { error } = await supabaseClient.storage
    .from("mashrooi-media")
    .upload(filePath, file, { cacheControl: "3600", upsert: false });
  if (error) {
    console.warn("Supabase Storage upload note:", error.message);
    return "";
  }
  const { data } = supabaseClient.storage
    .from("mashrooi-media")
    .getPublicUrl(filePath);
  return data && data.publicUrl ? data.publicUrl : "";
}

async function handleImageFileUpload(fileInput, targetInputId, folder = "general") {
  const file = fileInput && fileInput.files && fileInput.files[0];
  if (!file) return;
  showToast("جاري رفع الصورة...");
  const url = await uploadImageToSupabaseStorage(file, folder);
  if (!url) {
    showToast("تعذر رفع الصورة، تأكدي من إنشاء حاوية mashrooi-media وتفعيل صلاحياتها");
    return;
  }
  const targetEl = document.getElementById(targetInputId);
  if (targetEl) targetEl.value = url;
  showToast("تم رفع الصورة وحفظ رابطها بنجاح ✅");
}

async function resolveImageInput(urlInputId, fileInputId, folder) {
  const urlEl = document.getElementById(urlInputId);
  const fileEl = document.getElementById(fileInputId);
  const currentVal = (urlEl?.value || "").trim();
  if (currentVal.startsWith("http")) return currentVal;
  const file = fileEl?.files?.[0];
  if (file) {
    const uploadedUrl = await uploadImageToSupabaseStorage(file, folder);
    if (uploadedUrl) {
      if (urlEl) urlEl.value = uploadedUrl;
      return uploadedUrl;
    }
  }
  return currentVal;
}

async function syncSellerAccountToSupabase(acc) {
  if (!supabaseClient || !acc || !acc.email) return;
  const payload = {
    email: acc.email.toLowerCase(),
    name: acc.name || "",
    username: acc.username || "",
    password: acc.password || "",
    recovery_word: acc.recoveryWord || "",
    store_id: acc.storeId || null,
    updated_at: new Date().toISOString()
  };
  const { error } = await supabaseClient
    .from("seller_accounts")
    .upsert(payload, { onConflict: "email" });
  if (error) console.warn("Supabase seller account sync note:", error.message);
}

async function loadSellerAccountsFromSupabase() {
  if (!supabaseClient) return;
  const { data, error } = await supabaseClient.from("seller_accounts").select("*");
  if (error || !Array.isArray(data) || data.length === 0) return;
  if (!Array.isArray(state.sellerAccounts)) state.sellerAccounts = [];
  data.forEach(row => {
    const mapped = {
      email: row.email,
      name: row.name,
      username: row.username,
      password: row.password,
      recoveryWord: row.recovery_word,
      storeId: row.store_id
    };
    const idx = state.sellerAccounts.findIndex(a => a.email.toLowerCase() === mapped.email.toLowerCase());
    if (idx >= 0) state.sellerAccounts[idx] = mapped;
    else state.sellerAccounts.push(mapped);
  });
  saveState();
}

async function syncStoreToSupabase(store) {
  if (!supabaseClient || !store) return;
  const v = store.verification || {};
  const payload = {
    id: store.id,
    name: store.name,
    handle: store.handle || "",
    gov: store.gov || "",
    city: store.city || "",
    avatar_url: store.avatarUrl || "",
    approved: Boolean(store.approved),
    verified: Boolean(v.verified),
    plan_id: v.planId || null,
    expires_at: v.expiresAt || null,
    updated_at: new Date().toISOString()
  };
  const { error } = await supabaseClient.from("stores").upsert(payload, { onConflict: "id" });
  if (error) {
    console.warn("Supabase store sync note:", error.message);
  }
}

async function loadStoresFromSupabase() {
  if (!supabaseClient) return;
  const { data, error } = await supabaseClient.from("stores").select("*");
  if (error || !Array.isArray(data) || data.length === 0) return;

  data.forEach(row => {
    const existing = state.stores.find(s => s.id === row.id);
    const verObj = row.verified
      ? {
          verified: true,
          planId: row.plan_id || "monthly",
          planLabel: row.plan_id === "lifetime" ? "توثيق مدى الحياة" : "توثيق شهر",
          expiresAt: row.expires_at || null
        }
      : { verified: false };

    if (existing) {
      existing.name = row.name || existing.name;
      existing.handle = row.handle || existing.handle;
      existing.gov = row.gov || existing.gov;
      existing.city = row.city || existing.city;
      if (typeof row.approved === "boolean") existing.approved = row.approved;
      existing.verification = verObj;
    } else {
      state.stores.unshift({
        id: row.id,
        slug: row.id,
        name: row.name || "متجر",
        handle: row.handle || "",
        icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" />',
        avatarUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80",
        cover: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
        promoTitle: `أهلاً بكم في متجر ${row.name || ""} على منصة مشروعي`,
        promoBadge: "متجر معتمد",
        description: `مشروع محلي في ${row.gov || ""}`,
        gov: row.gov || "صنعاء",
        city: row.city || "المركز",
        whatsapp: "967781604308",
        category: "local",
        approved: typeof row.approved === "boolean" ? row.approved : true,
        paused: false,
        featured: false,
        womenLed: true,
        deliveryFee: 1000,
        deliveryNote: "توصيل مباشر بإدارة المتجر",
        rating: 5.0,
        visitors: 1,
        verification: verObj
      });
    }
  });

  localStorage.setItem("mashrooi_state_v4", JSON.stringify(state));
  if (currentPage === "home") renderHome();
  else if (currentPage === "stores") renderStoresPage();
  else if (currentPage === "account") renderAccountPage();
}


async function syncProductToSupabase(product) {
  if (!supabaseClient || !product) return;
  const payload = {
    id: product.id,
    store_id: product.storeId,
    name: product.name,
    category: product.category || "local",
    price: Number(product.price) || 0,
    old_price: product.oldPrice ? Number(product.oldPrice) : null,
    stock: Number(product.stock) || 0,
    preorder: Boolean(product.preorder),
    prep_time: product.prepTime || "جاهز للتسليم",
    options: Array.isArray(product.options) ? product.options.join(" | ") : (product.options || ""),
    image: product.image || "",
    description: product.description || "",
    trending: Boolean(product.trending),
    hidden: Boolean(product.hidden)
  };
  const { error } = await supabaseClient.from("products").upsert(payload, { onConflict: "id" });
  if (error) console.warn("Supabase product sync note:", error.message);
}

async function saveOrderToSupabase(orderObj) {
  if (!supabaseClient || !orderObj) return;
  const { error } = await supabaseClient.from("orders").upsert(orderObj, { onConflict: "id" });
  if (error) console.warn("Supabase order sync note:", error.message);
}

async function loadOrdersFromSupabase(storeId = null) {
  if (typeof state !== 'undefined' && state && state.role === 'seller') {
    const acc = (state.sellerAccounts || []).find(a => a.name === state.userName || a.username === state.userName || a.storeId === state.activeSellerStoreId);
    storeId = (acc && acc.storeId) || state.activeSellerStoreId || storeId;
  }
  if (!supabaseClient) return;
  let query = supabaseClient.from("orders").select("*").order("created_at", { ascending: false });
  if (storeId) query = query.eq("store_id", storeId);
  const { data, error } = await query;
  if (error || !Array.isArray(data)) return;
  if (!Array.isArray(state.orders)) state.orders = [];
  if (storeId) {
    state.orders = state.orders.filter(o => (o && (o.storeId || o.store_id)) !== storeId);
  }
  data.forEach(row => {
    let parsedItems = [];
    try {
      parsedItems = typeof row.items_json === "string" ? JSON.parse(row.items_json) : (row.items_json || []);
    } catch (e) {
      parsedItems = [];
    }
    const mapped = {
      id: row.id,
      storeId: row.store_id,
      customerName: row.customer_name || "عميل",
      items: parsedItems,
      subTotal: Number(row.subtotal) || 0,
      deliveryFee: Number(row.delivery_fee) || 0,
      total: Number(row.total) || 0,
      status: row.status || "جديد",
      createdAt: row.created_at || new Date().toISOString()
    };
    const idx = state.orders.findIndex(o => o.id === mapped.id);
    if (idx >= 0) state.orders[idx] = mapped;
    else state.orders.push(mapped);
  });
  saveState();
  if (currentPage === "account" && state.role === "seller" && state.sellerTab === "orders") {
    renderAccountPage();
  }
}

async function updateOrderStatusInSupabase(orderId, newStatus) {
  if (!Array.isArray(state.orders)) state.orders = [];
  const ord = state.orders.find(o => o.id === orderId);
  if (ord) ord.status = newStatus;
  saveState();
  if (supabaseClient) {
    const { error } = await supabaseClient.from("orders").update({ status: newStatus }).eq("id", orderId);
    if (error) console.warn("Supabase order status update note:", error.message);
  }
  showToast(`تم تحديث حالة الطلب إلى: ${newStatus}`);
  if (currentPage === "account") renderAccountPage();
}

function supportApproveStoreVerification(storeId) {
  const store = state.stores.find(s => s.id === storeId);
  if (!store) return;
  const selVal = document.getElementById('supportVerifyPlanSelect')?.value || pendingSelectedVerifyPlan || 'monthly';
  const plan = VERIFICATION_PLANS.find(p => p.id === selVal) || VERIFICATION_PLANS[0];
  const now = new Date();
  const expiresAt = plan.id === 'monthly'
    ? new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString()
    : null;

  store.verification = {
    verified: true,
    planId: plan.id,
    planLabel: plan.title,
    amountYER: plan.priceYER,
    verifiedBy: 'الدعم الفني',
    verifiedAt: now.toISOString(),
    expiresAt
  };
  saveState();
  syncStoreToSupabase(store);
  showToast(`تم توثيق حساب "${store.name}" (${plan.title}) بواسطة الدعم الفني ✅`);
  openAccountVerificationModal(storeId);
  if (currentPage === 'account') renderAccountPage();
  else if (currentPage === 'stores') renderStoresPage();
  else if (currentPage === 'home') renderHome();
}

function revokeStoreVerification(storeId) {
  const store = state.stores.find(s => s.id === storeId);
  if (!store) return;
  store.verification = { verified: false };
  saveState();
  syncStoreToSupabase(store);
  showToast('تم إلغاء توثيق الحساب');
  openAccountVerificationModal(storeId);
  if (currentPage === 'account') renderAccountPage();
  else if (currentPage === 'stores') renderStoresPage();
  else if (currentPage === 'home') renderHome();
}

function renderHome() {
  const main = document.getElementById('mainContent');
  if (!main) return;
  const query = ((document.getElementById('globalSearch')?.value || state.quickSearchQuery || '')).trim().toLowerCase();
  const gov = document.getElementById('govFilter')?.value || state.selectedGov || 'all';

  let approvedStores = getApprovedStores();
  if (gov !== 'all') approvedStores = approvedStores.filter(s => s.gov === gov);
  if (state.quickChip === 'featured') approvedStores = approvedStores.filter(s => s.featured);
  if (state.quickChip === 'women') approvedStores = approvedStores.filter(s => s.womenLed);

  let visibleProducts = state.products.filter(p => {
    if (p.hidden) return false;
    const st = state.stores.find(s => s.id === p.storeId);
    if (!st || !st.approved || st.paused) return false;
    if (gov !== 'all' && st.gov !== gov) return false;
    if (state.quickChip === 'trending' && !p.trending) return false;
    if (state.quickChip === 'offers' && !p.oldPrice) return false;
    if (state.quickChip === 'women' && !st.womenLed) return false;
    if (state.quickChip === 'preorder' && !p.preorder) return false;
    if (state.selectedCategory !== 'all' && p.category !== state.selectedCategory) return false;
    if (query && !p.name.toLowerCase().includes(query) && !st.name.toLowerCase().includes(query)) return false;
    return true;
  });

  const spotlightStore = approvedStores[0] || getApprovedStores()[0];

  const totalStoresCount = (state && Array.isArray(state.stores)) ? state.stores.length : 0;
  const totalSalesAmount = (state && Array.isArray(state.orders))
    ? state.orders.reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0)
    : 0;

  main.innerHTML = `
    

    

    <div class="section-header">
      <h2>عروض ومشاريع بارزة</h2>
      <button class="section-link" onclick="navigateTo('stores')">عرض كل المتاجر ←</button>
    </div>
    <div class="play-carousel">
      ${approvedStores.map(store => `
        <div class="play-card">
          <div class="play-cover" style="background-image: url('${store.cover}')" onclick="openStoreModal('${store.id}')"></div>
          <div class="play-store-bar">
            <div class="play-store-info">
              ${renderStoreAvatar(store, 'play-store-icon')}
              <div class="play-store-meta">
                <h4 style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;"><span>${store.name}</span>${renderStoreVerifiedBadge(store, 15)}</h4>
                <span>👁️ ${store.visitors} زائر • ${store.gov}${store.city ? ' - ' + store.city : ''}</span>
              </div>
            </div>
            <button class="btn-play" onclick="openStoreModal('${store.id}')">تصفح المتجر</button>
          </div>
        </div>
      `).join('')}
    </div>

    ${spotlightStore ? `
      <div class="spotlight-card">
        <img src="${spotlightStore.cover}" class="spotlight-thumb" alt="${spotlightStore.name}" />
        <div>
          <div class="spotlight-tag">✨ مشروع مقترح لك • ${spotlightStore.gov}</div>
          <h3 style="font-size:16px;margin-bottom:6px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span>${spotlightStore.name}</span>${renderStoreVerifiedBadge(spotlightStore, 16)}</h3>
          <button class="btn-play" onclick="openStoreModal('${spotlightStore.id}')">عرض التفاصيل</button>
        </div>
      </div>
    ` : ''}

    <div class="section-header">
      <h2>وصول سريع للمتاجر المعتمدة</h2>
    </div>
    <div class="quick-stores-strip">
      ${getApprovedStores().map(s => `
        <div class="quick-store-item" onclick="openStoreModal('${s.id}')">
          ${renderStoreAvatar(s, 'quick-store-avatar')}
          <span>${s.name}</span>
        </div>
      `).join('')}
    </div>

    <div class="section-header">
      <h2>المنتجات والمنشورات (${visibleProducts.length})</h2>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="section-link" onclick="state.quickChip='all'; renderHome();">الكل</button>
        <button type="button" class="section-link" onclick="toggleDiscountOnlyFilter()">العروض</button>
        <button type="button" class="section-link" onclick="togglePreorderOnlyFilter()">حجز مسبق</button>
      </div>
    </div>
    ${visibleProducts.length === 0 ? `<div class="panel">لا توجد منتجات مطابقة لخيارات البحث الحالية.</div>` : `
      <div class="products-grid">
        ${visibleProducts.map(renderProductCard).join('')}
      </div>
    `}
  `;
}

function selectCategory(catId) {
  state.selectedCategory = state.selectedCategory === catId ? 'all' : catId;
  renderHome();
}

function renderProductCard(p) {
  const store = state.stores.find(s => s.id === p.storeId);
  const isFav = state.favorites.includes(p.id);
  return `
    <div class="product-card">
      <div class="product-img-wrap" onclick="openProductModal('${p.id}')">
        <img src="${p.image}" alt="${p.name}" />
        <span class="tag-pill ${p.preorder ? 'tag-preorder' : ''}">
          ${p.preorder ? `حجز مسبق (${p.prepTime})` : 'جاهز للتسليم'}
        </span>
        <button class="fav-btn" onclick="event.stopPropagation(); toggleFavorite('${p.id}')">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="product-body">
        <div>
          <div class="product-store">${store ? `${store.name} • ${store.gov}` : ''}</div>
          <div class="product-title" onclick="openProductModal('${p.id}')">${p.name}</div>
        </div>
        <div>
          <div class="price-row">
            <span class="price-now">${formatYER(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${formatYER(p.oldPrice)}</span>` : ''}
          </div>
          <div class="card-actions">
            <button class="btn btn-primary" onclick="addToCart('${p.id}')">+ للسلة</button>
            <button class="btn btn-outline" onclick="shareProductWhatsApp('${p.id}')" title="مشاركة واتساب">📤</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function toggleFavorite(productId) {
  if (state.favorites.includes(productId)) {
    state.favorites = state.favorites.filter(id => id !== productId);
    showToast('تمت الإزالة من المفضلة');
  } else {
    state.favorites.push(productId);
    showToast('تمت الإضافة إلى المفضلة ❤️');
  }
  saveState();
  if (currentPage === 'favorites') renderFavoritesPage();
  else renderHome();
}

function addToCart(productId, selectedOption = null) {
  const p = state.products.find(x => x.id === productId);
  const opt = selectedOption || (Array.isArray(p.options) ? p.options[0] : p.options);
  const existing = state.cart.find(item => item.productId === productId && item.option === opt);
  if (existing) existing.qty += 1;
  else state.cart.push({ productId, qty: 1, option: opt });
  saveState();
  showToast('تمت إضافة المنتج إلى السلة <img src="https://i.postimg.cc/BZTSgb3f/In-Shot-20261129-052952625.jpg" alt="السلة" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-cart-custom.jpg\';" />');
}

function shareProductWhatsApp(productId) {
  const p = state.products.find(x => x.id === productId);
  const s = state.stores.find(x => x.id === p.storeId);
  const text = `✨ منتج مميز على منصة *مشروعي*:\n🛍️ *${p.name}*\n<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" /> المتجر: ${s.name} (${s.gov})\n💰 السعر: ${formatYER(p.price)}\n⏱️ التجهيز: ${p.prepTime}\nاطلبه الآن مباشرة عبر واتساب!`;
  window.open(`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
}

function openProductModal(productId) {
  const p = state.products.find(x => x.id === productId);
  const s = state.stores.find(x => x.id === p.storeId);
  const opts = Array.isArray(p.options) ? p.options : [p.options];
  const modal = document.getElementById('productModal');

  modal.innerHTML = `
    <img src="${p.image}" style="width:100%;height:200px;object-fit:cover;border-radius:14px;margin-bottom:12px;" />
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <span style="color:var(--primary);font-weight:700;font-size:13px;cursor:pointer;" onclick="openStoreModal('${s.id}')"><img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" /> ${s.name} (${s.gov} - ${s.city})</span>
      <span style="font-size:12px;background:var(--primary-light);padding:3px 8px;border-radius:8px;">المتوفر: ${p.stock}</span>
    </div>
    <h3 style="font-size:20px;margin-bottom:6px;">${p.name}</h3>
    <p style="font-size:14px;color:var(--text-muted);margin-bottom:10px;">${p.description}</p>
    <div class="form-group">
      <label>اختر المواصفة / الحجم:</label>
      <select id="selectedProdOption" class="form-control">
        ${opts.map(o => `<option value="${o}">${o}</option>`).join('')}
      </select>
    </div>
    <div class="price-row" style="margin:12px 0;">
      <span class="price-now" style="font-size:20px;">${formatYER(p.price)}</span>
      ${p.oldPrice ? `<span class="price-old">${formatYER(p.oldPrice)}</span>` : ''}
    </div>
    <div class="card-actions">
      <button class="btn btn-primary" onclick="addToCart('${p.id}', document.getElementById('selectedProdOption').value); hideModals();">إضافة إلى السلة</button>
      <button class="btn btn-whatsapp" onclick="shareProductWhatsApp('${p.id}')">تواصل واتساب</button>
      <button class="btn btn-outline" onclick="rateStoreQuick('${s.id}')">⭐ تقييم المتجر</button>
      <button class="btn btn-outline" onclick="hideModals()">إغلاق</button>
    </div>
  `;
  showModal('productModal');
}

function rateStoreQuick(storeId) {
  const s = state.stores.find(x => x.id === storeId);
  if (!s) return;
  const raw = prompt('قيّم هذا المتجر من 1 إلى 5:', '5');
  if (raw === null) return;
  const val = Math.min(5, Math.max(1, Number(raw) || 5));
  const current = Number(s.rating) || 4.8;
  s.rating = Number(((current + val) / 2).toFixed(1));
  saveState();
  syncStoreToSupabase(s);
  showToast(`شكرًا لتقييمك (${val}/5) — تقييم المتجر الآن ${s.rating}`);
}

function openStoreModal(storeId) {
  const s = state.stores.find(x => x.id === storeId);
  s.visitors = (s.visitors || 0) + 1;
  saveState();
  const storeProducts = state.products.filter(p => p.storeId === storeId && !p.hidden);
  const modal = document.getElementById('storeModal');
  modal.innerHTML = `
    <div class="insta-top-row">
      ${renderStoreAvatar(s, 'insta-avatar')}
      <div class="insta-stats">
        <div><strong>${storeProducts.length}</strong><span>منتج/منشور</span></div>
        <div><strong>${s.visitors}</strong><span>زائر</span></div>
        <div><strong>${s.rating}</strong><span>تقييم</span></div>
      </div>
    </div>
    <h3 style="font-size:18px;margin-bottom:2px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span>${s.name}</span>${renderStoreVerifiedBadge(s, 17)}</h3>
    <div style="font-size:12px;color:var(--primary);font-weight:700;margin-bottom:6px;">${s.handle || '@' + s.slug} • ${s.gov} - ${s.city}</div>
    <p style="font-size:13px;color:var(--text-muted);margin-bottom:10px;">${s.description}</p>
    ${(() => {
      const hasNote = typeof s.deliveryNote === 'string' && s.deliveryNote.trim() !== '';
      const hasFee = s.deliveryFee !== null && s.deliveryFee !== undefined && String(s.deliveryFee).trim() !== '' && Number(s.deliveryFee) > 0;
      if (!hasNote && !hasFee) return '';
      return `<div style="font-size:12px;background:var(--primary-light);padding:8px 12px;border-radius:10px;margin-bottom:12px;">
        <img src="https://i.postimg.cc/DwMnZbrC/In-Shot-20261129-053043524.jpg" alt="الشاحنة" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-truck-custom.jpg\';" /> <strong>التوصيل:</strong>${hasNote ? ` ${s.deliveryNote.trim()}` : ''}${hasFee ? ` (${formatYER(Number(s.deliveryFee))})` : ''}
      </div>`;
    })()}
    <h4 style="margin-bottom:8px;">منشورات ومنتجات المتجر</h4>
    <div class="products-grid" style="grid-template-columns:1fr 1fr;margin-bottom:14px;">
      ${storeProducts.map(p => `
        <div class="product-card">
          <img src="${p.image}" style="width:100%;height:110px;object-fit:cover;cursor:pointer;" onclick="openProductModal('${p.id}')" />
          <div style="padding:8px;">
            <strong style="font-size:13px;">${p.name}</strong><br/>
            <small style="color:var(--primary);font-weight:700;">${formatYER(p.price)}</small>
            <button class="btn btn-primary" style="width:100%;margin-top:6px;" onclick="addToCart('${p.id}')">+ سلة</button>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="card-actions">
      <a class="btn btn-whatsapp" style="flex:1;text-decoration:none;" target="_blank" href="https://wa.me/${s.whatsapp}?text=${encodeURIComponent('مرحبًا، أود الاستفسار عن منتجات متجركم في منصة مشروعي')}">مراسلة المتجر واتساب</a>
      <button class="btn btn-outline" onclick="hideModals()">إغلاق</button>
    </div>
  `;
  showModal('storeModal');
}

function openStoreRegistrationModal() {
  const activeGovs = state.governorates.filter(g => g.active);
  const modal = document.getElementById('storeRegModal');
  modal.innerHTML = `
    <h3 style="margin-bottom:4px;"><img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" /> إنشاء حساب مشروع / متجر جديد</h3>
    <p style="font-size:12px;color:var(--text-muted);margin-bottom:14px;">
      سجّل مشروعك المنزلي أو متجرك لبدء نشر المنتجات وتخصيص البروفايل ومتابعة عدد الزوار.
    </p>
    <div class="form-group">
      <label>اسم المشروع / المتجر</label>
      <input id="regStoreName" class="form-control" placeholder="مثال: ركن الحرف والضيافة" />
    </div>
    <div class="form-group">
      <label>اسم المستخدم / المعرّف</label>
      <input id="regStoreHandle" class="form-control" placeholder="@my_project_ye" />
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div class="form-group">
        <label>المحافظة</label>
        <select id="regStoreGov" class="form-control">
          ${activeGovs.map(g => `<option value="${g.name}">${g.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>المدينة / المديرية</label>
        <input id="regStoreCity" class="form-control" placeholder="مثال: التحرير / المعلا" />
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div class="form-group">
        <label>التصنيف الرئيسي</label>
        <select id="regStoreCat" class="form-control">
          ${CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>رقم واتساب (967...)</label>
        <input id="regStoreWa" class="form-control" placeholder="967770000888" />
      </div>
    </div>
    <div class="form-group">
      <label>نبذة تعريفية عن المشروع (البروفايل)</label>
      <textarea id="regStoreDesc" class="form-control" rows="2" placeholder="اكتب وصفًا مختصرًا لمنتجاتك أو خدماتك..."></textarea>
    </div>
    <div class="form-group">
      <label>صورة البروفايل / الشعار (رابط صورة أو رفع من الجهاز)</label>
      <input id="regStoreAvatarUrl" class="form-control" placeholder="https://... أو ارفع صورة بالأسفل" />
      <input id="regStoreAvatarFile" type="file" accept="image/*" class="form-control" style="margin-top:6px;" onchange="previewFileToInput(this, 'regStoreAvatarUrl')" />
    </div>
    <div class="card-actions">
      <button class="btn btn-primary" onclick="submitStoreRegistration()">إنشاء المتجر والانتقال للبروفايل</button>
      <button class="btn btn-outline" onclick="hideModals()">إلغاء</button>
    </div>
  `;
  showModal('storeRegModal');
}

function previewFileToInput(fileInput, targetInputId) {
  const file = fileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById(targetInputId).value = e.target.result;
  };
  reader.readAsDataURL(file);
}

function submitStoreRegistration() {
  const name = document.getElementById('regStoreName').value.trim();
  let handle = document.getElementById('regStoreHandle').value.trim();
  const gov = document.getElementById('regStoreGov').value;
  const city = document.getElementById('regStoreCity').value.trim() || 'المركز';
  const category = document.getElementById('regStoreCat').value;
  const whatsapp = document.getElementById('regStoreWa').value.trim();
  const description = document.getElementById('regStoreDesc').value.trim() || `مشروع منزلي في ${gov}`;
  const avatarUrl = document.getElementById('regStoreAvatarUrl').value.trim();

  if (!name || !whatsapp) {
    showToast('يرجى إدخال اسم المشروع ورقم واتساب');
    return;
  }

  if (!handle) {
    handle = '@' + name.replace(/\s+/g, '_').toLowerCase();
  } else if (!handle.startsWith('@')) {
    handle = '@' + handle;
  }

  const newId = 's' + Date.now();
  const newStore = {
    id: newId,
    slug: 'store-' + Math.floor(100 + Math.random() * 900),
    name,
    handle,
    icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" />',
    avatarUrl: avatarUrl || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
    cover: avatarUrl || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    promoTitle: `أهلاً بكم في متجر ${name} على منصة مشروعي`,
    promoBadge: 'متجر جديد',
    description,
    gov,
    city,
    whatsapp,
    category,
    approved: true,
    paused: false,
    featured: false,
    womenLed: true,
    deliveryFee: 1000,
    deliveryNote: `توصيل مباشر بإدارة ${name}`,
    rating: 5.0,
    visitors: 1
  };

  state.stores.unshift(newStore);
  state.activeSellerStoreId = newId;
  state.role = 'seller';
  state.sellerTab = 'profile';
  saveState();
  if (typeof syncStoreToSupabase === 'function') {
    syncStoreToSupabase(newStore);
  }
  hideModals();
  showToast('تم إنشاء حساب المتجر بنجاح 🎉');
  navigateTo('account');
}

function renderCategoriesPage() {
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div class="section-header"><h2>جميع تصنيفات المشاريع</h2></div>
    <div class="categories-grid" style="grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));">
      ${CATEGORIES.map(c => {
        const count = state.products.filter(p => p.category === c.id && !p.hidden).length;
        return `
          <div class="cat-card" onclick="selectCategory('${c.id}')">
            <div class="icon">${renderCategoryIcon(c)}</div>
            <h4>${c.name}</h4>
            <small style="color:var(--text-muted);">${count} منتجات</small>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderStoresPage() {
  const main = document.getElementById('mainContent');
  const approved = getApprovedStores();
  main.innerHTML = `
    <div class="section-header">
      <h2>المتاجر المعتمدة (${approved.length})</h2>
      <button class="btn btn-primary" style="flex:none;" onclick="openStoreRegistrationModal()">+ تسجيل متجر جديد</button>
    </div>
    <div class="products-grid">
      ${approved.map(s => `
        <div class="play-card stores-tab-card" style="min-width:100%;max-width:100%;">
          <div class="play-cover" style="background-image:url('${s.cover}')" onclick="openStoreModal('${s.id}')"></div>
          <div class="play-store-bar stores-tab-bar-clean">
            ${renderStoreAvatar(s, 'play-store-icon')}
            <button type="button" class="btn-play stores-enter-only-btn" onclick="openStoreModal('${s.id}')">دخول المتجر</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderFavoritesPage() {
  const main = document.getElementById('mainContent');
  const favProducts = state.products.filter(p => state.favorites.includes(p.id));
  main.innerHTML = `
    <div class="section-header"><h2>المنتجات المفضلة (${favProducts.length})</h2></div>
    ${favProducts.length === 0 ? `<div class="panel">قائمة المفضلة فارغة حاليًا.</div>` : `
      <div class="products-grid">${favProducts.map(renderProductCard).join('')}</div>
    `}
  `;
}

function renderCartPage() {
  const main = document.getElementById('mainContent');
  if (state.cart.length === 0) {
    main.innerHTML = `<div class="panel" style="text-align:center;padding:30px;">
      <h3>سلة المشتريات فارغة <img src="https://i.postimg.cc/BZTSgb3f/In-Shot-20261129-052952625.jpg" alt="السلة" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-cart-custom.jpg\';" /></h3>
      <p style="color:var(--text-muted);margin:8px 0 14px;">تصفح منتجات الأسر المنتجة والمشاريع المنزلية وأضف ما يعجبك.</p>
      <button class="btn btn-primary" onclick="navigateTo('home')">تصفح المنتجات</button>
    </div>`;
    return;
  }

  const grouped = {};
  state.cart.forEach(item => {
    const p = state.products.find(x => x.id === item.productId);
    if (!p) return;
    if (!grouped[p.storeId]) grouped[p.storeId] = [];
    grouped[p.storeId].push({ product: p, qty: item.qty, option: item.option });
  });

  main.innerHTML = `
    <div class="section-header"><h2>سلة المشتريات (مقسمة حسب المتجر)</h2></div>
    ${Object.keys(grouped).map(storeId => {
      const store = state.stores.find(s => s.id === storeId);
      const items = grouped[storeId];
      const subTotal = items.reduce((sum, x) => sum + x.product.price * x.qty, 0);
      const hasFee = store.deliveryFee !== null && store.deliveryFee !== undefined && String(store.deliveryFee).trim() !== '' && Number(store.deliveryFee) > 0;
      const feeAmount = hasFee ? Number(store.deliveryFee) : 0;
      const totalWithDelivery = subTotal + feeAmount;

      return `
        <div class="panel">
          <strong><img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" /> ${store.name} (${store.gov})</strong>
          ${items.map(x => `
            <div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0;">
              <div>
                <strong>${x.product.name}</strong><br/>
                <small style="color:var(--text-muted);">${x.option} • ${formatYER(x.product.price)} × ${x.qty}</small>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-outline" onclick="changeQty('${x.product.id}', '${x.option}', -1)">-</button>
                <strong>${x.qty}</strong>
                <button class="btn btn-outline" onclick="changeQty('${x.product.id}', '${x.option}', 1)">+</button>
              </div>
            </div>
          `).join('')}
          <div style="font-size:13px;margin-top:8px;">
            <div>مجموع المنتجات: <strong>${formatYER(subTotal)}</strong></div>
            ${hasFee ? `<div>رسوم التوصيل: <strong>${formatYER(feeAmount)}</strong></div>` : ''}
            <div>الإجمالي: <strong>${formatYER(totalWithDelivery)}</strong></div>
          </div>
          <button class="btn btn-whatsapp" style="width:100%;margin-top:10px;" onclick="checkoutStoreOrder('${storeId}')">
            إرسال الطلب عبر واتساب المتجر 📲
          </button>
        </div>
      `;
    }).join('')}
  `;
}

function changeQty(productId, option, delta) {
  const item = state.cart.find(i => i.productId === productId && i.option === option);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(i => !(i.productId === productId && i.option === option));
  saveState();
  renderCartPage();
}

function checkoutStoreOrder(storeId) {
  const store = state.stores.find(s => s.id === storeId);
  const storeItems = state.cart.filter(i => {
    const p = state.products.find(x => x.id === i.productId);
    return p && p.storeId === storeId;
  });

  let lines = [];
  let subTotal = 0;
  storeItems.forEach(i => {
    const p = state.products.find(x => x.id === i.productId);
    subTotal += p.price * i.qty;
    lines.push(`- ${p.name} [${i.option}] (العدد: ${i.qty}) = ${formatYER(p.price * i.qty)}`);
  });

  const hasFee = store.deliveryFee !== null && store.deliveryFee !== undefined && String(store.deliveryFee).trim() !== '' && Number(store.deliveryFee) > 0;
  const feeAmount = hasFee ? Number(store.deliveryFee) : 0;
  const total = subTotal + feeAmount;
  if (!Array.isArray(state.orders)) state.orders = [];
  const orderRecord = {
    id: 'ord_' + Date.now(),
    storeId: store.id,
    customerName: state.userName || 'عميل',
    items: storeItems.map(i => {
      const p = state.products.find(x => x.id === i.productId);
      return { name: p ? p.name : i.productId, option: i.option, qty: i.qty, price: p ? p.price : 0 };
    }),
    subTotal,
    deliveryFee: feeAmount,
    total,
    status: 'جديد',
    createdAt: new Date().toISOString()
  };
  state.orders.unshift(orderRecord);
  saveOrderToSupabase({
    id: orderRecord.id,
    store_id: orderRecord.storeId,
    customer_name: orderRecord.customerName,
    items_json: JSON.stringify(orderRecord.items),
    subtotal: orderRecord.subTotal,
    delivery_fee: feeAmount,
    total: orderRecord.total,
    status: orderRecord.status
  });
  state.cart = state.cart.filter(i => {
    const p = state.products.find(x => x.id === i.productId);
    return p && p.storeId !== storeId;
  });
  saveState();

  const msg = `🛍️ *طلب جديد من منصة مشروعي*\nالمتجر: ${store.name}\n\n${lines.join('\n')}${hasFee ? `\nرسوم التوصيل: ${formatYER(feeAmount)}` : ''}\n\n*الإجمالي: ${formatYER(total)}*`;
  window.open(`https://wa.me/${store.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  renderCartPage();
}

function renderAccountPage() {
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <h3>${state.role === 'seller' ? 'إدارة مشروعي' : state.role === 'admin' ? 'لوحة إدارة المنصة' : 'حسابي وطلباتي'}</h3>
          <p style="font-size:12px;color:var(--text-muted);">
            ${state.role === 'seller' ? 'صاحب مشروع' : state.role === 'admin' ? 'الإدارة' : 'العميل'}:
            <strong>${state.userName || 'زائر'}</strong>
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${state.role === 'seller' ? `<button class="btn btn-outline" onclick="openAccountVerificationModal()">🏅 توثيق مشروعي</button>` : ''}
          ${state.role === 'admin' ? `<button class="btn btn-outline" onclick="openDeveloperVerificationModal()">🏅 شهادة توثيق المنصة</button>` : ''}
          <button class="btn btn-outline" onclick="logoutToGate()">تسجيل خروج / تبديل الواجهة</button>
        </div>
      </div>
    </div>

    ${state.role === 'customer' ? renderCustomerDashboard() : ''}
    ${state.role === 'seller' ? renderSellerDashboard() : ''}
    ${state.role === 'admin' ? renderAdminDashboard() : ''}
  `;
}

function renderCustomerDashboard() {
  const myOrders = (state.orders || []).filter(o => !state.userName || o.customerName === state.userName);
  return `
    <div class="panel">
      <h3>واجهة العميل</h3>
      <p style="font-size:13px;color:var(--text-muted);margin-top:6px;">
        أهلًا بك ${state.userName || ''}، يمكنك تصفح المشاريع والمنتجات وإضافتها إلى السلة أو المفضلة ومتابعة طلباتك.
      </p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button class="btn btn-primary" onclick="navigateTo('home')">الانتقال لتصفح المنتجات</button>
        <button class="btn btn-outline" onclick="loadOrdersFromSupabase()">🔄 تحديث حالة الطلبات</button>
      </div>
    </div>

    <div class="panel">
      <h3 style="margin-bottom:10px;">سجل طلباتي (${myOrders.length})</h3>
      ${myOrders.length === 0 ? `
        <p style="font-size:13px;color:var(--text-muted);">لا توجد طلبات مسجلة باسمك بعد.</p>
      ` : myOrders.map(ord => {
        const st = state.stores.find(s => s.id === ord.storeId);
        return `
          <div style="border-bottom:1px solid var(--primary-light);padding:10px 0;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong>طلب #${String(ord.id).replace('ord_', '')} — ${st ? st.name : 'متجر'}</strong>
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px;background:var(--primary-light);color:var(--primary-dark);">${ord.status || 'جديد'}</span>
                ${(ord.status !== 'مكتمل' && ord.status !== 'ملغي') ? `<button type="button" class="btn btn-outline" style="padding:3px 8px;font-size:11px;" onclick="cancelCustomerOrder('${ord.id}')">إلغاء الطلب</button>` : ''}
              </div>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">
              ${(ord.items || []).map(it => `• ${it.name} (${it.option || ''}) × ${it.qty}`).join(' | ')}
            </div>
            <div style="font-size:13px;font-weight:700;color:var(--primary);margin-top:6px;">
              الإجمالي: ${formatYER(ord.total || 0)}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderSellerDashboard() {
  const currentAccount = (state.sellerAccounts || []).find(a =>
    (state.userName && (a.name === state.userName || a.username === state.userName)) ||
    (state.activeSellerStoreId && a.storeId === state.activeSellerStoreId)
  );
  const ownedStoreId = (currentAccount && currentAccount.storeId) || state.activeSellerStoreId;
  const myStore = state.stores.find(s => s.id === ownedStoreId);
  if (!myStore) {
    return `<div class="panel"><h3>حساب صاحب المشروع</h3><p style="font-size:13px;color:var(--text-muted);margin-top:6px;">لا يوجد متجر مرتبط بحسابك الحالي.</p></div>`;
  }
  state.activeSellerStoreId = myStore.id;
  const myProducts = state.products.filter(p => p.storeId === myStore.id);

  return `
    <div class="insta-store-header">
      <div class="insta-top-row">
        ${renderStoreAvatar(myStore, 'insta-avatar')}
        <div class="insta-stats">
          <div><strong>${myProducts.length}</strong><span>منشور/منتج</span></div>
          <div><strong>${myStore.visitors}</strong><span>عدد الزوار</span></div>
          <div><strong>0%</strong><span>عمولة</span></div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div>
          <h3 style="font-size:18px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span>${myStore.name}</span>${renderStoreVerifiedBadge(myStore, 17)}</h3>
          <small style="color:var(--primary);font-weight:700;">${myStore.handle || ''} • ${myStore.gov} - ${myStore.city}</small>
        </div>

      </div>
      <p style="font-size:13px;color:var(--text-muted);margin-top:8px;">${myStore.description}</p>
    </div>

    <div class="tabs-row">
      <button class="chip ${state.sellerTab === 'profile' ? 'active' : ''}" onclick="state.sellerTab='profile'; renderAccountPage()">✏️ تعديل البروفايل والاسم</button>
      <button class="chip ${state.sellerTab === 'publish' ? 'active' : ''}" onclick="state.sellerTab='publish'; renderAccountPage()">📸 نشر منتج / منشور جديد</button>
      <button class="chip ${state.sellerTab === 'products' ? 'active' : ''}" onclick="state.sellerTab='products'; renderAccountPage()">🛍️ منشوراتي (${myProducts.length})</button>
      <button class="chip ${state.sellerTab === 'orders' ? 'active' : ''}" onclick="state.sellerTab='orders'; renderAccountPage(); loadOrdersFromSupabase('${myStore.id}');">📦 الطلبات (${(state.orders || []).filter(o => o.storeId === myStore.id).length})</button>
    </div>

    ${state.sellerTab === 'profile' ? `
      <div class="panel">
        <h3 style="margin-bottom:10px;">تعديل بروفايل المشروع / المتجر</h3>
        <div class="form-group">
          <label>اسم المشروع / المتجر</label>
          <input id="editStoreName" class="form-control" value="${myStore.name}" />
        </div>
        <div class="form-group">
          <label>المعرّف / اسم الحساب</label>
          <input id="editStoreHandle" class="form-control" value="${myStore.handle || ''}" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div class="form-group">
            <label>المحافظة / المدينة</label>
            <select id="editStoreGov" class="form-control">
              ${(state.governorates || []).filter(g => g.active).map(g => `<option value="${g.name}" ${myStore.gov === g.name ? 'selected' : ''}>${g.name}</option>`).join('')}
              ${myStore.gov && !(state.governorates || []).some(g => g.name === myStore.gov) ? `<option value="${myStore.gov}" selected>${myStore.gov}</option>` : ''}
            </select>
          </div>
          <div class="form-group">
            <label>المدينة / المديرية</label>
            <input id="editStoreCity" class="form-control" value="${myStore.city || ''}" placeholder="مثال: المركز / السبعين / كريتر" />
          </div>
        </div>
        <div class="form-group">
          <label>وصف المشروع (البايو)</label>
          <textarea id="editStoreDesc" class="form-control" rows="2">${myStore.description}</textarea>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div class="form-group">
            <label>رسوم التوصيل (اختياري)</label>
            <input id="editStoreDeliveryFee" type="number" class="form-control" value="${myStore.deliveryFee ?? ''}" placeholder="مثال: 1000" />
          </div>
          <div class="form-group">
            <label>تفاصيل التوصيل (اختياري)</label>
            <input id="editStoreDeliveryNote" class="form-control" value="${myStore.deliveryNote || ''}" placeholder="مثال: توصيل خلال 24 ساعة" />
          </div>
        </div>
        <div class="form-group">
          <label>صورة البروفايل (رابط أو رفع صورة)</label>
          <input id="editStoreAvatar" class="form-control" value="${myStore.avatarUrl || ''}" />
          <input id="editStoreAvatarFile" type="file" accept="image/*" class="form-control" style="margin-top:6px;" onchange="handleImageFileUpload(this, 'editStoreAvatar', 'stores')" />
        </div>
        <button class="btn btn-primary" style="width:100%;" onclick="saveStoreProfile('${myStore.id}')">حفظ التغييرات على البروفايل</button>
      </div>
    ` : ''}

    ${state.sellerTab === 'publish' ? `
      <div class="panel">
        <h3 style="margin-bottom:10px;">نشر منتج أو منشور جديد في المتجر</h3>
        <div class="form-group">
          <label>عنوان المنتج / المنشور</label>
          <input id="pubTitle" class="form-control" placeholder="مثال: عباية مطرزة يدويًا أو بوكس ضيافة" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div class="form-group">
            <label>السعر (ريال يمني)</label>
            <input id="pubPrice" type="number" class="form-control" placeholder="5000" />
          </div>
          <div class="form-group">
            <label>الكمية المتاحة</label>
            <input id="pubStock" type="number" class="form-control" value="10" />
          </div>
        </div>
        <div class="form-group">
          <label>صورة المنتج / المنشور (رابط أو رفع صورة)</label>
          <input id="pubImg" class="form-control" placeholder="https://... أو ارفع صورة" />
          <input id="pubImgFile" type="file" accept="image/*" class="form-control" style="margin-top:6px;" onchange="handleImageFileUpload(this, 'pubImg', 'products')" />
        </div>
        <div class="form-group">
          <label>تفاصيل المنشور / المنتج</label>
          <textarea id="pubDesc" class="form-control" rows="2" placeholder="اكتب تفاصيل المنتج أو العرض..."></textarea>
        </div>
        <button class="btn btn-primary" style="width:100%;" onclick="publishStorePost('${myStore.id}')">نشر الآن في المتجر</button>
      </div>
    ` : ''}

    ${state.sellerTab === 'products' ? `
      <div class="panel">
        <h3 style="margin-bottom:10px;">المنتجات والمنشورات المنشورة (${myProducts.length})</h3>
        ${myProducts.length === 0 ? `<p style="font-size:13px;color:var(--text-muted);">لم تقم بنشر أي منتج بعد.</p>` : myProducts.map(p => `
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--primary-light);padding:10px 0;gap:8px;flex-wrap:wrap;">
            <div>
              <strong>${p.name}</strong>
              <span style="font-size:11px;margin-right:6px;padding:2px 7px;border-radius:99px;background:${p.hidden ? 'var(--beige)' : 'var(--primary-light)'};color:var(--text-dark);">${p.hidden ? 'مخفي' : 'ظاهر'}</span><br/>
              <small style="color:var(--text-muted);">${formatYER(p.price)} • المتوفر: ${p.stock} • ${p.preorder ? 'حجز مسبق' : 'جاهز'}</small>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline" onclick="quickEditProduct('${p.id}')">تعديل السعر/الكمية</button>
              <button type="button" class="btn btn-outline" onclick="toggleProductHidden('${p.id}')">${p.hidden ? 'إظهار' : 'إخفاء'}</button>
              <button type="button" class="btn btn-outline" onclick="duplicateProductQuick('${p.id}')">تكرار</button>
              <button type="button" class="btn btn-danger" onclick="deleteProduct('${p.id}')">حذف</button>
            </div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${state.sellerTab === 'orders' ? (() => {
      const storeOrders = (state.orders || []).filter(o => o.storeId === myStore.id);
      return `
        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
            <h3>الطلبات الواردة للمتجر (${storeOrders.length})</h3>
            <button type="button" class="btn btn-outline" onclick="loadOrdersFromSupabase('${myStore.id}')">🔄 تحديث الطلبات</button>
          </div>
          ${storeOrders.length === 0 ? `
            <p style="font-size:13px;color:var(--text-muted);">لا توجد طلبات محفوظة لهذا المتجر حاليًا.</p>
          ` : storeOrders.map(ord => `
            <div style="border-bottom:1px solid var(--primary-light);padding:12px 0;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong>طلب #${ord.id.replace('ord_', '')} — ${ord.customerName || 'عميل'}</strong>
                <span style="font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px;background:var(--primary-light);color:var(--primary-dark);">${ord.status || 'جديد'}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin:6px 0;">
                ${(ord.items || []).map(it => `• ${it.name} (${it.option || ''}) × ${it.qty}`).join('<br/>')}
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;">
                <strong style="color:var(--primary);">الإجمالي: ${formatYER(ord.total || 0)}</strong>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn btn-outline" onclick="updateOrderStatusInSupabase('${ord.id}', 'قيد التجهيز')">قيد التجهيز</button>
                  <button type="button" class="btn btn-primary" style="flex:none;" onclick="updateOrderStatusInSupabase('${ord.id}', 'مكتمل')">✓ مكتمل</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    })() : ''}
  `;
}

async function saveStoreProfile(storeId) {
  const s = state.stores.find(x => x.id === storeId);
  if (!s) return;
  const newName = document.getElementById('editStoreName').value.trim();
  if (newName) s.name = newName;
  s.handle = document.getElementById('editStoreHandle').value.trim();
  const newGov = document.getElementById('editStoreGov')?.value.trim();
  const newCity = document.getElementById('editStoreCity')?.value.trim();
  if (newGov) s.gov = newGov;
  if (newCity !== undefined) s.city = newCity;
  s.description = document.getElementById('editStoreDesc').value.trim();
  const feeRaw = document.getElementById('editStoreDeliveryFee')?.value;
  const noteRaw = document.getElementById('editStoreDeliveryNote')?.value.trim();
  s.deliveryFee = (feeRaw !== undefined && String(feeRaw).trim() !== '' && Number(feeRaw) > 0) ? Number(feeRaw) : null;
  s.deliveryNote = noteRaw || '';
  const av = await resolveImageInput('editStoreAvatar', 'editStoreAvatarFile', 'stores');
  if (av) {
    s.avatarUrl = av;
    s.cover = av;
  }
  saveState();
  await syncStoreToSupabase(s);
  showToast('تم تحديث بروفايل المشروع بنجاح ✅');
  renderAccountPage();
}

async function publishStorePost(storeId) {
  const s = state.stores.find(x => x.id === storeId);
  const name = document.getElementById('pubTitle').value.trim();
  const price = Number(document.getElementById('pubPrice').value);
  const stock = Number(document.getElementById('pubStock').value) || 5;
  const uploadedImg = await resolveImageInput('pubImg', 'pubImgFile', 'products');
  const img = uploadedImg || 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80';
  const description = document.getElementById('pubDesc').value.trim() || 'منشور جديد من متجرنا على منصة مشروعي.';

  if (!name || !price) {
    showToast('يرجى إدخال عنوان المنتج والسعر بالريال اليمني');
    return;
  }

  state.products.unshift({
    id: 'p' + Date.now(),
    storeId,
    name,
    category: s.category || 'local',
    price,
    oldPrice: null,
    stock,
    preorder: false,
    prepTime: 'جاهز للتسليم',
    options: ['قياسي'],
    image: img,
    description,
    trending: true,
    hidden: false
  });
  const createdProd = state.products[0];
  if (typeof window.clearSellerPublishDraft === 'function') window.clearSellerPublishDraft();
  state.sellerTab = 'products';
  saveState();
  syncProductToSupabase(createdProd);
  showToast('تم نشر المنتج/المنشور في متجرك بنجاح 🎉');
  renderAccountPage();
}

function toggleProductHidden(prodId) {
  const p = state.products.find(x => x.id === prodId);
  if (!p) return;
  p.hidden = !p.hidden;
  saveState();
  syncProductToSupabase(p);
  showToast(p.hidden ? 'تم إخفاء المنتج مؤقتًا' : 'تم إظهار المنتج للمتصفحين');
  renderAccountPage();
}

function quickEditProduct(prodId) {
  const p = state.products.find(x => x.id === prodId);
  if (!p) return;
  const nextPrice = prompt('أدخل السعر الجديد (ريال يمني):', String(p.price));
  if (nextPrice === null) return;
  const parsedPrice = Number(nextPrice);
  if (!parsedPrice || parsedPrice <= 0) {
    showToast('يرجى إدخال سعر صحيح');
    return;
  }
  const nextStock = prompt('أدخل الكمية المتوفرة:', String(p.stock ?? 0));
  if (nextStock === null) return;
  const parsedStock = Math.max(0, Number(nextStock) || 0);

  p.price = parsedPrice;
  p.stock = parsedStock;
  saveState();
  syncProductToSupabase(p);
  showToast('تم تحديث السعر والكمية بنجاح ✅');
  renderAccountPage();
}

function deleteProduct(prodId) {
  state.products = state.products.filter(x => x.id !== prodId);
  saveState();
  showToast('تم حذف المنشور');
  renderAccountPage();
}

function adminUpdateOrderStatus(orderId, newStatus) {
  if (!state || !Array.isArray(state.orders)) return;
  const ord = state.orders.find(o => o.id === orderId);
  if (!ord) return;
  ord.status = newStatus;
  if (typeof saveState === 'function') saveState();
  if (typeof syncOrderToSupabase === 'function') syncOrderToSupabase(ord);
  showToast('تم تحديث حالة الطلب إلى: ' + newStatus);
  if (typeof renderAccountPage === 'function') renderAccountPage();
}

function adminDeleteProduct(prodId) {
  if (!state || !Array.isArray(state.products)) return;
  state.products = state.products.filter(p => p.id !== prodId);
  if (typeof saveState === 'function') saveState();
  showToast('تم حذف المنتج');
  if (typeof renderAccountPage === 'function') renderAccountPage();
}

function renderAdminDashboard() {
  const stores = (state && Array.isArray(state.stores)) ? state.stores : [];
  const products = (state && Array.isArray(state.products)) ? state.products : [];
  const orders = (state && Array.isArray(state.orders)) ? state.orders : [];
  const ratings = (state && Array.isArray(state.appRatings)) ? state.appRatings : [];

  const totalVisitors = stores.reduce((sum, s) => sum + (Number(s.visitors) || 0), 0);
  const totalSales = orders.reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0);

  return `
    <div class="panel">
      <h3 style="margin-bottom:10px;">📊 ملخص لوحة الإدارة</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;">
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">المتاجر</div>
          <strong style="font-size:16px;color:var(--primary);">${stores.length}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">المنتجات</div>
          <strong style="font-size:16px;color:var(--primary);">${products.length}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">الطلبات</div>
          <strong style="font-size:16px;color:var(--primary);">${orders.length}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">إجمالي الزوار</div>
          <strong style="font-size:16px;color:var(--primary);">${totalVisitors}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">إجمالي المبيعات</div>
          <strong style="font-size:16px;color:var(--primary);">${totalSales}</strong>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button type="button" class="btn btn-outline" onclick="syncAllWithSupabaseManual()">🔄 تحديث البيانات</button>
      </div>
      <div style="margin-top:14px;">
        <h4 style="margin-bottom:8px;font-size:14px;color:var(--text-main);">أقسام المنصة</h4>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
          <button type="button" class="v62-stat-card" style="cursor:pointer;text-align:right;" onclick="navigateTo('categories')">
            <div>
              <div class="v62-stat-label">إدارة الأقسام</div>
              <div style="font-size:13px;font-weight:800;color:#1E4E36;">المنتجات والتصنيفات</div>
            </div>
            <div class="v62-stat-icon">⚙️</div>
          </button>
          <button type="button" class="v62-stat-card" style="cursor:pointer;text-align:right;" onclick="navigateTo('stores')">
            <div>
              <div class="v62-stat-label">متابعة المتاجر</div>
              <div style="font-size:13px;font-weight:800;color:#1E4E36;">الطلبات والمتاجر</div>
            </div>
            <div class="v62-stat-icon">📋</div>
          </button>
          <button type="button" class="v62-stat-card" style="cursor:pointer;text-align:right;" onclick="syncAllWithSupabaseManual()">
            <div>
              <div class="v62-stat-label">المزامنة والتقارير</div>
              <div style="font-size:13px;font-weight:800;color:#1E4E36;">تحديث البيانات</div>
            </div>
            <div class="v62-stat-icon">📊</div>
          </button>
          <button type="button" class="v62-stat-card" style="cursor:pointer;text-align:right;" onclick="openFontAndSizeModal()">
            <div>
              <div class="v62-stat-label">تخصيص المنصة</div>
              <div style="font-size:13px;font-weight:800;color:#1E4E36;">الإعدادات والخطوط</div>
            </div>
            <div class="v62-stat-icon">⚙️</div>
          </button>
        </div>
      </div>
      <div style="display:none;">
      </div>
    </div>

    <div class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin-bottom:0;">إعداد كلمة مرور لوحة الإدارة</h3>
        <button type="button" class="section-link" id="toggleAdminDashPassBtn" onclick="toggleAdminDashPassVisibility()">إظهار الحالية</button>
      </div>
      <div class="form-group">
        <label>كلمة المرور الحالية / الجديدة للوحة الإدارة</label>
        <input id="adminNewPassInput" type="password" class="form-control" autocomplete="off" value="${state.adminPassword || ''}" />
      </div>
      <button class="btn btn-primary" onclick="updateAdminPassword()">حفظ كلمة مرور الإدارة</button>
    </div>

    <div class="panel">
      <h3 style="margin-bottom:10px;"><img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" /> إدارة المتاجر والتوثيق (${stores.length})</h3>
      ${stores.length === 0 ? '<p style="font-size:13px;color:var(--text-muted);">لا توجد متاجر مسجلة بعد.</p>' : stores.map(s => `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--primary-light);padding:10px 0;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>${s.name || 'متجر'}</strong> ${s.handle ? '(' + s.handle + ')' : ''}
            <div style="font-size:12px;color:var(--text-muted);">${s.gov || ''} ${s.city ? '- ' + s.city : ''} • الزوار: ${s.visitors || 0}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            ${typeof renderStoreVerifiedBadge === 'function' ? renderStoreVerifiedBadge(s, 15) : ''}
            <button type="button" class="btn btn-primary" style="flex:none;" onclick="pendingSelectedVerifyPlan='monthly'; supportApproveStoreVerification('${s.id}')">توثيق شهر (600)</button>
            <button type="button" class="btn btn-outline" onclick="pendingSelectedVerifyPlan='lifetime'; supportApproveStoreVerification('${s.id}')">مدى الحياة (1500)</button>
            <button class="btn ${s.approved ? 'btn-outline' : 'btn-primary'}" onclick="toggleStoreApproval('${s.id}')">
              ${s.approved ? 'معتمد ✅' : 'اعتماد'}
            </button>
            <button type="button" class="btn btn-outline" style="color:var(--danger);border-color:var(--danger);" onclick="adminConfirmDeleteStore('${s.id}')">🗑️ حذف المتجر</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="panel">
      <h3 style="margin-bottom:10px;">📦 إدارة الطلبات (${orders.length})</h3>
      ${orders.length === 0 ? '<p style="font-size:13px;color:var(--text-muted);">لا توجد طلبات حتى الآن.</p>' : orders.map(o => `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--primary-light);padding:10px 0;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>طلب #${String(o.id || '').replace('ord_', '')}</strong> — ${o.customerName || 'عميل'}
            <div style="font-size:12px;color:var(--text-muted);">الحالة: <strong>${o.status || 'جديد'}</strong> • الإجمالي: ${o.total || o.amount || 0}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" onclick="adminUpdateOrderStatus('${o.id}', 'قيد التجهيز')">قيد التجهيز</button>
            <button type="button" class="btn btn-primary" style="flex:none;" onclick="adminUpdateOrderStatus('${o.id}', 'مكتمل')">مكتمل</button>
            <button type="button" class="btn btn-outline" onclick="adminUpdateOrderStatus('${o.id}', 'ملغي')">إلغاء</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="panel">
      <h3 style="margin-bottom:10px;">🛍️ إدارة المنتجات (${products.length})</h3>
      ${products.length === 0 ? '<p style="font-size:13px;color:var(--text-muted);">لا توجد منتجات مسجلة حالياً.</p>' : products.map(p => `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--primary-light);padding:8px 0;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>${p.name || 'منتج'}</strong>
            <div style="font-size:12px;color:var(--text-muted);">السعر: ${p.price || 0} • الكمية: ${p.stock ?? 'متوفر'} • ${p.hidden ? 'مخفي' : 'ظاهر'}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline" onclick="toggleProductHidden('${p.id}')">${p.hidden ? 'إظهار' : 'إخفاء'}</button>
            <button type="button" class="btn btn-outline" onclick="adminDeleteProduct('${p.id}')">حذف</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="panel" id="adminAppRatingsCard">
      <h3 style="margin-bottom:10px;">⭐ تقييمات التطبيق الواردة (${ratings.length})</h3>
      <div id="adminAppRatingsList"></div>
    </div>
  `;
}

function toggleAdminDashPassVisibility() {
  const input = document.getElementById('adminNewPassInput');
  const btn = document.getElementById('toggleAdminDashPassBtn');
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  if (btn) btn.textContent = isHidden ? 'إخفاء الحالية' : 'إظهار الحالية';
}

function updateAdminPassword() {
  const val = document.getElementById('adminNewPassInput').value.trim();
  if (!val) {
    showToast('يرجى إدخال كلمة مرور صالحة');
    return;
  }
  state.adminPassword = val;
  saveState();
  showToast('تم تحديث كلمة مرور لوحة الإدارة بنجاح ✅');
}

async function toggleStoreApproval(storeId) {
  const s = state.stores.find(x => x.id === storeId);
  if (!s) return;
  const nextApproved = !Boolean(s.approved);
  s.approved = nextApproved;
  s.manualApprovalOverride = true;
  if (typeof saveState === 'function') saveState();
  try {
    if (typeof syncStoreToSupabase === 'function') {
      await syncStoreToSupabase(s);
    } else if (typeof supabaseClient !== 'undefined' && supabaseClient) {
      await supabaseClient.from("stores").update({ approved: nextApproved }).eq("id", s.id);
    }
  } catch (e) {
    console.warn("Store approval sync note:", e && e.message ? e.message : e);
  }
  showToast(nextApproved ? 'تم اعتماد المتجر وحفظ الحالة' : 'تم إلغاء اعتماد المتجر وحفظ الحالة');
  if (typeof renderAccountPage === 'function') renderAccountPage();
}

(function protectManualApprovalStateV50() {
  if (typeof loadStoresFromSupabase === 'function') {
    const origLoadStores = loadStoresFromSupabase;
    window.loadStoresFromSupabase = async function(...args) {
      const manualMap = new Map();
      if (typeof state !== 'undefined' && state && Array.isArray(state.stores)) {
        state.stores.forEach(st => {
          if (st && st.manualApprovalOverride) {
            manualMap.set(st.id, Boolean(st.approved));
          }
        });
      }
      const res = await origLoadStores.apply(this, args);
      if (typeof state !== 'undefined' && state && Array.isArray(state.stores) && manualMap.size > 0) {
        let changed = false;
        state.stores.forEach(st => {
          if (st && manualMap.has(st.id)) {
            const desired = manualMap.get(st.id);
            if (st.approved !== desired) {
              st.approved = desired;
              changed = true;
            }
          }
        });
        if (changed && typeof saveState === 'function') saveState();
      }
      return res;
    };
  }
})();

function openModal(id) {
  if (id === 'notificationsModal') {
    document.getElementById(id).innerHTML = `
      <h3 style="margin-bottom:10px;">🔔 الإشعارات</h3>
      <div class="panel" style="padding:10px;font-size:13px;">🔐 تم تفعيل شاشة الدخول وكلمة مرور لوحة الإدارة واسترجاع الحساب عبر البريد.</div>
      <div class="panel" style="padding:10px;font-size:13px;">👁️ يظهر عدد الزوار لكل متجر في البروفايل والواجهة الرئيسية.</div>
      <button class="btn btn-primary" style="width:100%;" onclick="hideModals()">إغلاق</button>
    `;
  } else if (id === 'pwaModal') {
    document.getElementById(id).innerHTML = `
      <h3 style="margin-bottom:8px;">📲 تثبيت تطبيق مشروعي (PWA)</h3>
      <p style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">
        افتح قائمة المتصفح واختر <strong>«الإضافة إلى الشاشة الرئيسية»</strong> لتثبيت التطبيق على هاتفك.
      </p>
      <button class="btn btn-primary" style="width:100%;" onclick="hideModals()">حسنًا</button>
    `;
  }
  showModal(id);
}

function showModal(id) {
  document.getElementById('modalOverlay').classList.remove('hidden');
  document.querySelectorAll('.modal-card').forEach(m => m.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function hideModals() {
  document.getElementById('modalOverlay').classList.add('hidden');
  document.querySelectorAll('.modal-card').forEach(m => m.classList.add('hidden'));
}

function closeAllModals(e) {
  if (!e || !e.target || e.target.id === 'modalOverlay' || e.target.closest('.close-modal-btn')) {
    hideModals();
  }
}

if ('serviceWorker' in navigator) {
  let _swReloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!_swReloaded) {
      _swReloaded = true;
      window.location.reload();
    }
  });
  navigator.serviceWorker.register('./service-worker.js?v=92.27.10').then(reg => {
    reg.update().catch(() => {});
  }).catch(() => {});
}

if (state.darkMode) {
  document.body.classList.add('dark-mode');
  const darkBtn = document.getElementById('darkModeBtn');
  if (darkBtn) darkBtn.textContent = '☀️';
}
populateGovernoratesSelect();
updateBadges();
syncEntryVisibility();
if (state && state.loggedIn && (state.role === 'seller' || state.role === 'admin')) {
  navigateTo('account');
} else {
  renderHome();
}
loadStoresFromSupabase();
loadSellerAccountsFromSupabase();


const FONT_OPTIONS = [
  { id: 'official', label: 'الخط الرسمي للتطبيق (iPhone.v2)', css: "'iPhone-BoHasssoN', -apple-system, BlinkMacSystemFont, 'SF Pro Arabic', sans-serif" },
  { id: 'almasiri', label: 'الخط المسيري', css: "'Reem Kufi', 'Noto Kufi Arabic', 'iPhone-BoHasssoN', sans-serif" },
  { id: 'amiri', label: 'الخط الأميري', css: "'Amiri', 'iPhone-BoHasssoN', serif" },
  { id: 'tajawal', label: 'خط تجوال (Tajawal)', css: "'Tajawal', sans-serif" },
  { id: 'ibm', label: 'خط IBM Plex Sans Arabic', css: "'IBM Plex Sans Arabic', sans-serif" }
];

function getAppPrefs() {
  const saved = JSON.parse(localStorage.getItem('mashrooi_prefs_v1') || '{}');
  return {
    fontId: saved.fontId || 'official',
    fontScale: saved.fontScale || 1
  };
}

function applyAppPrefs() {
  const prefs = getAppPrefs();
  const chosen = FONT_OPTIONS.find(f => f.id === prefs.fontId) || FONT_OPTIONS[0];
  document.documentElement.style.setProperty('--app-font', chosen.css);
  document.documentElement.style.setProperty('--font-scale', String(prefs.fontScale));
}

function setFontChoice(fontId) {
  const prefs = getAppPrefs();
  prefs.fontId = fontId;
  localStorage.setItem('mashrooi_prefs_v1', JSON.stringify(prefs));
  applyAppPrefs();
  if (typeof showToast === 'function') showToast('تم تحديث خط التطبيق بنجاح');
  openFontModal();
}

function setFontScale(scaleVal) {
  const prefs = getAppPrefs();
  prefs.fontScale = Number(scaleVal) || 1;
  localStorage.setItem('mashrooi_prefs_v1', JSON.stringify(prefs));
  applyAppPrefs();
}

function toggleSidebar() {
  const drawer = document.getElementById('sideDrawer');
  const overlay = document.getElementById('sidebarOverlay');
  if (!drawer || !overlay) return;
  if (drawer.classList.contains('open')) {
    closeSidebar();
  } else {
    drawer.classList.add('open');
    overlay.classList.remove('hidden');
  }
}

function closeSidebar() {
  document.getElementById('sideDrawer')?.classList.remove('open');
  document.getElementById('sidebarOverlay')?.classList.add('hidden');
}

function goFromDrawer(route) {
  closeSidebar();
  if (typeof navigateTo === 'function') navigateTo(route);
}

function copySupportEmail() {
  const email = 'saharfahed02@gmail.com';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(email).catch(() => {});
  }
  if (typeof showToast === 'function') {
    showToast('تم نسخ بريد الدعم: saharfahed02@gmail.com');
  }
}

function showInfoPopup(title, bodyHtml) {
  closeSidebar();
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;
  let box = document.getElementById('dynamicInfoModal');
  if (!box) {
    box = document.createElement('div');
    box.id = 'dynamicInfoModal';
    box.className = 'modal-card';
    overlay.appendChild(box);
  }
  Array.from(overlay.children).forEach(ch => {
    if (ch.id !== 'dynamicInfoModal') ch.classList.add('hidden');
  });
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <h3>${title}</h3>
      <button type="button" class="icon-btn close-modal-btn" onclick="closeAllModals(event); return false;" aria-label="إغلاق">✕</button>
    </div>
    <div>${bodyHtml}</div>
  `;
  box.classList.remove('hidden');
  overlay.classList.remove('hidden');
}

function openAboutModal() {
  showInfoPopup('لمحة عن تطبيق مشروعي', `
    <p style="margin-bottom:10px;line-height:1.7;">
      <strong>لمحة:</strong> منصة رقمية تجمع أصحاب المشاريع المنزلية والأسر المنتجة بالعملاء في مختلف المحافظات لعرض المنتجات وتسهيل الطلب والتواصل.
    </p>
    <p style="margin-bottom:10px;line-height:1.7;">
      <strong>أهدافنا:</strong> تمكين الأسر المنتجة والمشاريع الصغيرة، وإبراز جودة المنتجات المحلية، وتوفير تجربة تسوق واضحة وسريعة للمستخدم.
    </p>
    <p style="margin-bottom:12px;line-height:1.7;">
      <strong>رسالتنا:</strong> إيصال إبداع كل بيت إلى كل اليمن بأسلوب عصري موثوق يخدم البائع والمشتري معًا.
    </p>
    <p style="font-size:0.9rem;color:var(--text-muted);">
      للدعم الفني: <a href="mailto:saharfahed02@gmail.com">saharfahed02@gmail.com</a>
    </p>
  `);
}

function openSettingsModal() {
  const prefs = getAppPrefs();
  showInfoPopup('إعدادات التطبيق', `
    <div class="form-group" style="margin-bottom:14px;">
      <label style="display:block;margin-bottom:6px;font-weight:700;">حجم الخط</label>
      <select class="form-control" onchange="setFontScale(this.value)">
        <option value="0.92" ${prefs.fontScale === 0.92 ? 'selected' : ''}>صغير</option>
        <option value="1" ${prefs.fontScale === 1 ? 'selected' : ''}>متوسط (افتراضي)</option>
        <option value="1.12" ${prefs.fontScale === 1.12 ? 'selected' : ''}>كبير</option>
        <option value="1.22" ${prefs.fontScale === 1.22 ? 'selected' : ''}>كبير جدًا</option>
      </select>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button type="button" class="btn btn-outline" onclick="if(typeof toggleDarkMode==='function')toggleDarkMode()">تبديل الوضع الليلي / النهاري</button>
      <button type="button" class="btn btn-primary" onclick="openFontModal()">إعدادات الخط</button>
    </div>
  `);
}

function openFontAndSizeModal() {
  closeSidebar();
  const prefs = getAppPrefs();
  const buttonsHtml = FONT_OPTIONS.map(f => `
    <button type="button" class="drawer-link" style="justify-content:space-between;${prefs.fontId === f.id ? 'border-color:var(--primary);font-weight:700;' : ''}" onclick="setFontChoice('${f.id}'); openFontAndSizeModal();">
      <span>${f.label}</span>
      <span>${prefs.fontId === f.id ? '✓ مفعل' : ''}</span>
    </button>
  `).join('');

  showInfoPopup('تغيير الخط والحجم', `
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
      ${buttonsHtml}
    </div>
    <div class="form-group" style="margin-bottom:0;">
      <label style="display:block;margin-bottom:6px;font-weight:700;">حجم الخط</label>
      <select class="form-control" onchange="setFontScale(this.value)">
        <option value="0.92" ${prefs.fontScale === 0.92 ? 'selected' : ''}>صغير</option>
        <option value="1" ${prefs.fontScale === 1 ? 'selected' : ''}>متوسط (افتراضي)</option>
        <option value="1.12" ${prefs.fontScale === 1.12 ? 'selected' : ''}>كبير</option>
        <option value="1.22" ${prefs.fontScale === 1.22 ? 'selected' : ''}>كبير جدًا</option>
      </select>
    </div>
  `);
}

function openFontModal() {
  const prefs = getAppPrefs();
  const buttonsHtml = FONT_OPTIONS.map(f => `
    <button type="button" class="drawer-link" style="justify-content:space-between;${prefs.fontId === f.id ? 'border-color:var(--primary);font-weight:700;' : ''}" onclick="setFontChoice('${f.id}')">
      <span>${f.label}</span>
      <span>${prefs.fontId === f.id ? '✓ مفعل' : ''}</span>
    </button>
  `).join('');
  showInfoPopup('تغيير خط التطبيق', `<div style="display:flex;flex-direction:column;gap:8px;">${buttonsHtml}</div>`);
}

applyAppPrefs();


function syncDrawerThemeLabel() {
  const isDark = document.body.classList.contains('dark-mode') || Boolean(state.darkMode);
  const darkBtn = document.getElementById('darkModeBtn');
  if (darkBtn) darkBtn.textContent = isDark ? '☀️' : '🌙';
  const dIcon = document.getElementById('drawerDarkIcon');
  const dLabel = document.getElementById('drawerDarkLabel');
  if (dIcon) dIcon.textContent = isDark ? '☀️' : '🌙';
  if (dLabel) dLabel.textContent = isDark ? 'الوضع النهاري' : 'الوضع الليلي';
}

document.addEventListener('DOMContentLoaded', () => {
  syncDrawerThemeLabel();
});
syncDrawerThemeLabel();


function getProjectVerificationData() {
  const saved = JSON.parse(localStorage.getItem('mashrooi_dev_cert_v1') || 'null');
  return saved || {
    verified: true,
    projectName: 'منصة مشروعي — من بيتك إلى كل اليمن',
    developerName: 'المطورة سحر فهد',
    roleTitle: 'تطوير سحر فهد',
    version: 'الإصدار السابع (v7)',
    serialCode: 'MASH-YE-SAHAR-007',
    dateStr: new Date().toLocaleDateString('ar-YE'),
    note: 'مشروع رقمي متكامل لدعم المشاريع المنزلية والأسر المنتجة في الجمهورية اليمنية.'
  };
}

function saveProjectVerificationData(data) {
  localStorage.setItem('mashrooi_dev_cert_v1', JSON.stringify(data));
}


const INSTA_VERIFIED_SVG = `<svg class="insta-verified-badge" viewBox="0 0 24 24" width="17" height="17" aria-label="موثق" role="img"><path fill="var(--primary)" d="M12 1.2l2.58 1.62 3.04-.27 1.33 2.74 2.74 1.33-.27 3.04L22.8 12l-1.62 2.58.27 3.04-2.74 1.33-1.33 2.74-3.04-.27L12 22.8l-2.58-1.62-3.04.27-1.33-2.74-2.74-1.33.27-3.04L1.2 12l1.62-2.58-.27-3.04 2.74-1.33 1.33-2.74 3.04.27L12 1.2z"/><path fill="#FFFFFF" d="M10.45 15.6l-3.1-3.1 1.4-1.4 1.7 1.7 4.45-4.45 1.4 1.4-5.85 5.85z"/></svg>`;

function openDeveloperVerificationModal() {
  closeSidebar();
  const cert = getProjectVerificationData();
  const bodyHtml = `
    <div id="printableDevCert" class="cert-box">
      <div class="cert-header-tag">${INSTA_VERIFIED_SVG}<span>توثيق رسمي للمشروع</span></div>
      <h4 class="cert-project-title">${cert.projectName}</h4>
      <p class="cert-developer-line">تطوير سحر فهد • <strong>${cert.developerName}</strong></p>
      <div class="cert-meta-grid">
        <div><span>رقم التوثيق:</span><strong>${cert.serialCode}</strong></div>
        <div><span>النسخة:</span><strong>${cert.version}</strong></div>
        <div><span>تاريخ التوثيق:</span><strong>${cert.dateStr}</strong></div>
        <div><span>الحالة:</span><strong>موثق رسميًا ✓</strong></div>
      </div>
      <p class="cert-note">${cert.note}</p>
    </div>

    <div class="form-group" style="margin-top:12px;">
      <label>تحديث بيانات التوثيق / الملاحظة</label>
      <input id="certSerialInput" class="form-control" value="${cert.serialCode}" placeholder="رقم التوثيق" style="margin-bottom:8px;" />
      <textarea id="certNoteInput" class="form-control" rows="2" placeholder="نص التوثيق أو وصف الإنجاز...">${cert.note}</textarea>
    </div>

    <div class="card-actions" style="margin-top:10px;">
      <button type="button" class="btn btn-primary" onclick="updateDeveloperCert()">حفظ التوثيق</button>
      <button type="button" class="btn btn-outline" onclick="copyDeveloperCertText()">📋 نسخ نص التوثيق</button>
      <button type="button" class="btn btn-outline" onclick="downloadDeveloperCertTxt()">⬇️ تحميل شهادة نصية</button>
    </div>
  `;
  showInfoPopup('توثيق المشروع — المطورة سحر فهد', bodyHtml);
}

function updateDeveloperCert() {
  const cert = getProjectVerificationData();
  const serialVal = document.getElementById('certSerialInput')?.value.trim();
  const noteVal = document.getElementById('certNoteInput')?.value.trim();
  if (serialVal) cert.serialCode = serialVal;
  if (noteVal) cert.note = noteVal;
  cert.verified = true;
  cert.dateStr = new Date().toLocaleDateString('ar-YE');
  saveProjectVerificationData(cert);
  showToast('تم حفظ توثيق المشروع باسم المطورة سحر فهد ✅');
  openDeveloperVerificationModal();
}

function getDeveloperCertPlainText() {
  const cert = getProjectVerificationData();
  return [
    '========================================',
    'شهادة توثيق مشروع رقمي',
    '========================================',
    'اسم المشروع: ' + cert.projectName,
    'الجهة المطورة: تطوير سحر فهد (' + cert.developerName + ')',
    'الإصدار: ' + cert.version,
    'رمز التوثيق: ' + cert.serialCode,
    'تاريخ التوثيق: ' + cert.dateStr,
    'الحالة: موثق رسميًا',
    'الوصف: ' + cert.note,
    '========================================'
  ].join('\n');
}

function copyDeveloperCertText() {
  const txt = getDeveloperCertPlainText();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(txt).catch(() => {});
  }
  showToast('تم نسخ شهادة التوثيق بنجاح ✅');
}

function downloadDeveloperCertTxt() {
  const cert = getProjectVerificationData();
  const txt = getDeveloperCertPlainText();
  const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tawtheeq-${cert.serialCode || 'mashrooi'}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('تم تحميل ملف التوثيق ✅');
}

function shareAppLink() {
  closeSidebar();
  const shareUrl = window.location.href || '';
  if (navigator.share) {
    navigator.share({
      title: 'مشروعي | من بيتك إلى كل اليمن',
      text: 'تصفح المشاريع المنزلية والأسر المنتجة في اليمن عبر منصة مشروعي',
      url: shareUrl
    }).catch(() => {});
  } else if (navigator.clipboard && shareUrl) {
    navigator.clipboard.writeText(shareUrl).then(() => {
      showToast('تم نسخ رابط المنصة 📋');
    }).catch(() => {
      showToast('رابط المنصة جاهز للمشاركة');
    });
  } else {
    showToast('مشروعي | من بيتك إلى كل اليمن');
  }
}

function logoutCurrentSessionSafe() {
  closeSidebar();
  if (!state) return;
  state.loggedIn = false;
  saveState();
  if (typeof syncEntryVisibility === 'function') {
    syncEntryVisibility();
  }
  showToast('تم تسجيل الخروج بنجاح');
}

function cancelCustomerOrder(orderId) {
  if (!state || !Array.isArray(state.orders)) return;
  const ord = state.orders.find(o => o.id === orderId);
  if (!ord) return;
  if (ord.status === 'مكتمل') {
    showToast('لا يمكن إلغاء طلب مكتمل');
    return;
  }
  ord.status = 'ملغي';
  saveState();
  if (typeof saveOrderToSupabase === 'function') {
    saveOrderToSupabase({
      id: ord.id,
      store_id: ord.storeId,
      customer_name: ord.customerName || 'عميل',
      items_json: JSON.stringify(ord.items || []),
      subtotal: ord.subTotal || 0,
      delivery_fee: ord.deliveryFee || 0,
      total: ord.total || 0,
      status: ord.status
    });
  }
  showToast('تم تحديث حالة الطلب إلى ملغي');
  if (typeof renderAccountPage === 'function') renderAccountPage();
}

function toggleDiscountOnlyFilter() {
  if (!state) return;
  state.quickChip = state.quickChip === 'offers' ? 'all' : 'offers';
  if (typeof renderHome === 'function') renderHome();
  showToast(state.quickChip === 'offers' ? 'تم عرض المنتجات المخفضة فقط 🔥' : 'تم عرض جميع المنتجات');
}

function togglePreorderOnlyFilter() {
  if (!state) return;
  state.quickChip = state.quickChip === 'preorder' ? 'all' : 'preorder';
  if (typeof renderHome === 'function') renderHome();
  showToast(state.quickChip === 'preorder' ? 'تم عرض منتجات الحجز المسبق 📅' : 'تم عرض جميع المنتجات');
}


function openQuickSearchAndGovModal() {
  const govList = (typeof GOVERNORATES !== 'undefined' && Array.isArray(GOVERNORATES))
    ? GOVERNORATES
    : ['صنعاء', 'عدن', 'تعز', 'إب', 'الحديدة', 'حضرموت', 'ذمار', 'مأرب'];

  const currentGov = state.selectedGov || 'all';
  const currentSearch = state.quickSearchQuery || '';

  if (typeof showInfoPopup === 'function') {
    showInfoPopup('بحث سريع وتصفية المحافظات', `
      <div class="form-group">
        <label style="display:block;margin-bottom:6px;font-weight:700;">ابحث عن منتج أو متجر</label>
        <input id="quickModalSearchInput" class="form-control" value="${currentSearch}" placeholder="مثال: عسل، بخور، خياطة..." />
      </div>
      <div class="form-group">
        <label style="display:block;margin-bottom:6px;font-weight:700;">المحافظة</label>
        <select id="quickModalGovSelect" class="form-control">
          <option value="all" ${currentGov === 'all' ? 'selected' : ''}>كل المحافظات</option>
          ${govList.map(g => `<option value="${g}" ${currentGov === g ? 'selected' : ''}>${g}</option>`).join('')}
        </select>
      </div>
      <div class="card-actions" style="margin-top:12px;">
        <button type="button" class="btn btn-primary" onclick="applyQuickSearchAndGov()">تطبيق التصفية</button>
        <button type="button" class="btn btn-outline" onclick="clearQuickSearchAndGov()">إعادة الكل</button>
      </div>
    `);
  }
}

function applyQuickSearchAndGov() {
  const qInput = document.getElementById('quickModalSearchInput');
  const gSelect = document.getElementById('quickModalGovSelect');
  state.quickSearchQuery = (qInput?.value || '').trim();
  state.selectedGov = gSelect?.value || 'all';
  if (typeof hideModals === 'function') hideModals();
  if (typeof navigateTo === 'function') navigateTo('home');
  showToast('تم تطبيق البحث والتصفية');
}

function clearQuickSearchAndGov() {
  state.quickSearchQuery = '';
  state.selectedGov = 'all';
  state.quickChip = 'all';
  state.selectedCategory = 'all';
  if (typeof hideModals === 'function') hideModals();
  if (typeof renderHome === 'function') renderHome();
  showToast('تم عرض جميع المنتجات والمشاريع');
}

function copyStoreWhatsAppSafe(storeId) {
  const s = (state.stores || []).find(x => x.id === storeId);
  if (!s) return;
  const info = `${s.name} (${s.gov || 'اليمن'}) - ${s.phone || s.whatsapp || ''}`.trim();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(info).then(() => showToast('تم نسخ بيانات التواصل 📋')).catch(() => showToast(info));
  } else {
    showToast(info);
  }
}

function duplicateProductQuick(prodId) {
  const p = (state.products || []).find(x => x.id === prodId);
  if (!p) return;
  const copy = {
    ...p,
    id: 'prod_' + Date.now(),
    name: `${p.name} (نسخة)`,
    hidden: false
  };
  state.products.unshift(copy);
  saveState();
  if (typeof syncProductToSupabase === 'function') syncProductToSupabase(copy);
  showToast('تم نسخ المنتج وإضافته بنجاح ✅');
  if (typeof renderAccountPage === 'function') renderAccountPage();
}


function filterFromDrawer(mode) {
  if (!state) return;
  state.quickChip = mode || 'all';
  if (typeof navigateTo === 'function') navigateTo('home');
  else if (typeof renderHome === 'function') renderHome();
  const labels = {
    all: 'تم عرض جميع المنتجات',
    offers: 'تم عرض العروض والتخفيضات 🔥',
    preorder: 'تم عرض منتجات الحجز المسبق 📅'
  };
  showToast(labels[mode] || 'تم التحديث');
}

function openStoreRatingPickerModal() {
  const stores = typeof getApprovedStores === 'function' ? getApprovedStores() : (state.stores || []);
  if (!stores.length) {
    showToast('لا توجد متاجر متاحة للتقييم حالياً');
    return;
  }
  if (typeof showInfoPopup === 'function') {
    showInfoPopup('تقييم متجر', `
      <div class="form-group">
        <label style="display:block;margin-bottom:6px;font-weight:700;">اختر المتجر</label>
        <select id="drawerRatingStoreSelect" class="form-control">
          ${stores.map(s => `<option value="${s.id}">${s.name} (${s.gov || 'اليمن'}) — ⭐ ${s.rating || 4.8}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label style="display:block;margin-bottom:6px;font-weight:700;">التقييم (من 1 إلى 5)</label>
        <select id="drawerRatingScoreSelect" class="form-control">
          <option value="5">5 نجوم — ممتاز</option>
          <option value="4">4 نجوم — جيد جداً</option>
          <option value="3">3 نجوم — جيد</option>
          <option value="2">2 نجوم — مقبول</option>
          <option value="1">1 نجمة — ضعيف</option>
        </select>
      </div>
      <div class="card-actions" style="margin-top:12px;">
        <button type="button" class="btn btn-primary" onclick="submitDrawerStoreRating()">حفظ التقييم</button>
        <button type="button" class="btn btn-outline" onclick="hideModals()">إلغاء</button>
      </div>
    `);
  }
}

function submitDrawerStoreRating() {
  const storeId = document.getElementById('drawerRatingStoreSelect')?.value;
  const score = Number(document.getElementById('drawerRatingScoreSelect')?.value || 5);
  const s = (state.stores || []).find(x => x.id === storeId);
  if (!s) return;
  const current = Number(s.rating) || 4.8;
  s.rating = Number(((current + score) / 2).toFixed(1));
  saveState();
  if (typeof syncStoreToSupabase === 'function') syncStoreToSupabase(s);
  if (typeof hideModals === 'function') hideModals();
  showToast(`تم حفظ تقييم ${s.name} (${s.rating}) ⭐`);
  if (typeof renderCurrentPage === 'function') renderCurrentPage();
}



function applyFontSizeImmediate(scaleVal) {
  const num = Number(scaleVal) || 0.92;
  const clamped = Math.max(0.75, Math.min(1.35, num));
  try {
    const prefs = typeof getAppPrefs === 'function' ? getAppPrefs() : {};
    prefs.fontScale = clamped;
    localStorage.setItem('mashrooi_app_prefs_v1', JSON.stringify(prefs));
  } catch (e) {}

  document.documentElement.style.setProperty('--font-scale', String(clamped));
  document.documentElement.style.fontSize = (13 * clamped).toFixed(2) + 'px';
  if (document.body) {
    document.body.style.setProperty('--font-scale', String(clamped));
    document.body.style.fontSize = (12 * clamped).toFixed(2) + 'px';
  }
}

// Wrap or hook setFontScale / applyFontPrefs if defined
if (typeof window !== 'undefined') {
  const _origSetFontScale = typeof setFontScale === 'function' ? setFontScale : null;
  window.setFontScale = function(val) {
    if (_origSetFontScale) {
      try { _origSetFontScale(val); } catch (e) {}
    }
    applyFontSizeImmediate(val);
  };

  const _origApplyFontPrefs = typeof applyFontPrefs === 'function' ? applyFontPrefs : null;
  window.applyFontPrefs = function() {
    if (_origApplyFontPrefs) {
      try { _origApplyFontPrefs(); } catch (e) {}
    }
    try {
      const prefs = typeof getAppPrefs === 'function' ? getAppPrefs() : {};
      applyFontSizeImmediate(prefs.fontScale || 0.92);
    } catch (e) {
      applyFontSizeImmediate(0.92);
    }
  };
}

// Attach instant live listeners to any font size controls/buttons/inputs in DOM
document.addEventListener('click', function(ev) {
  const target = ev.target ? ev.target.closest('button, [data-font-scale], [onclick*="FontScale"], [onclick*="fontScale"], [onclick*="setFont"]') : null;
  if (!target) return;
  const txt = (target.textContent || '').trim();
  const attrScale = target.getAttribute('data-font-scale');
  if (attrScale) {
    applyFontSizeImmediate(Number(attrScale));
    return;
  }
  if (txt.includes('صغير')) {
    applyFontSizeImmediate(0.84);
  } else if (txt.includes('متوسط') || txt.includes('عادي')) {
    applyFontSizeImmediate(0.96);
  } else if (txt.includes('كبير')) {
    applyFontSizeImmediate(1.14);
  }
}, true);

document.addEventListener('input', function(ev) {
  const el = ev.target;
  if (!el) return;
  if (el.type === 'range' && (el.id || '').toLowerCase().includes('font')) {
    applyFontSizeImmediate(Number(el.value));
  }
}, true);

// Dedicated handlers for drawer items so none accidentally bounce to home when a specific view/popup is intended
function openOrdersHistoryDirect() {
  if (typeof navigateTo === 'function') navigateTo('account');
  setTimeout(() => {
    const el = document.querySelector('[data-section="orders"], #ordersSection, .orders-list');
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}

function openProductManagerDirect() {
  if (typeof navigateTo === 'function') navigateTo('account');
  setTimeout(() => {
    const el = document.querySelector('[data-section="products"], #sellerProductsSection, .seller-products');
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}

function openNotificationsDirect() {
  if (typeof openNotificationsModal === 'function') {
    openNotificationsModal();
    return;
  }
  if (typeof showInfoPopup === 'function') {
    const notifs = (state && Array.isArray(state.notifications) && state.notifications.length)
      ? state.notifications.map(n => `<div class="panel" style="margin-bottom:8px;padding:10px;">${n.title || n.text || n}</div>`).join('')
      : '<p style="color:var(--text-muted);">لا توجد إشعارات جديدة حالياً.</p>';
    showInfoPopup('الإشعارات والتنبيهات', notifs);
  }
}

function openPwaDirect() {
  if (typeof openPwaModal === 'function') {
    openPwaModal();
    return;
  }
  if (typeof showInfoPopup === 'function') {
    showInfoPopup('تثبيت التطبيق على الجهاز', `
      <p style="line-height:1.6;margin-bottom:10px;">لتثبيت تطبيق <strong>مشروعي</strong> على هاتفك:</p>
      <p style="font-size:0.9rem;color:var(--text-muted);">• في متصفح Chrome: افتحي قائمة المتصفح (⋮) ثم اختاري <strong>إضافة إلى الشاشة الرئيسية</strong> أو <strong>تثبيت التطبيق</strong>.</p>
      <p style="font-size:0.9rem;color:var(--text-muted);">• في Safari (آيفون): اضغطي زر المشاركة ثم <strong>إضافة إلى الصفحة الرئيسية</strong>.</p>
    `);
  }
}

function shareAppLinkDirect() {
  if (typeof shareAppLink === 'function') {
    shareAppLink();
    return;
  }
  const url = window.location.href;
  if (navigator.clipboard && url) {
    navigator.clipboard.writeText(url).then(() => showToast('تم نسخ رابط المنصة 📋')).catch(() => showToast(url));
  }
}

// Run immediate font application on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => applyFontSizeImmediate(0.92));
} else {
  applyFontSizeImmediate(0.92);
}


function getAppRatingsList() {
  if (!state) return [];
  if (!Array.isArray(state.appRatings)) state.appRatings = [];
  return state.appRatings;
}

async function sendAppRatingToSupabase(ratingObj) {
  try {
    if (typeof sbClient !== 'undefined' && sbClient) {
      await sbClient.from('app_ratings').insert([ratingObj]);
    }
  } catch (e) {}
  try {
    if (typeof window.supabaseClient !== 'undefined' && window.supabaseClient) {
      await window.supabaseClient.from('app_ratings').insert([ratingObj]);
    }
  } catch (e) {}
}

function openAppRatingModal() {
  const ratings = getAppRatingsList();
  const avg = ratings.length
    ? (ratings.reduce((acc, r) => acc + (Number(r.stars) || 5), 0) / ratings.length).toFixed(1)
    : '5.0';

  const bodyHtml = `
    <div style="margin-bottom:10px;font-size:0.88rem;color:var(--text-muted);">
      متوسط تقييم التطبيق حالياً: <strong style="color:var(--primary);">⭐ ${avg}</strong> (${ratings.length} تقييم)
    </div>
    <div class="form-group">
      <label style="display:block;margin-bottom:6px;font-weight:700;">اختر عدد النجوم</label>
      <select id="appRatingStarsInput" class="form-control">
        <option value="5">⭐⭐⭐⭐⭐ (5 من 5 - ممتاز)</option>
        <option value="4">⭐⭐⭐⭐ (4 من 5 - جيد جداً)</option>
        <option value="3">⭐⭐⭐ (3 من 5 - جيد)</option>
        <option value="2">⭐⭐ (2 من 5 - مقبول)</option>
        <option value="1">⭐ (1 من 5 - ضعيف)</option>
      </select>
    </div>
    <div class="form-group">
      <label style="display:block;margin-bottom:6px;font-weight:700;">ملاحظتك أو رأيك للإدارة (اختياري)</label>
      <textarea id="appRatingNoteInput" class="form-control" rows="3" placeholder="اكتب رأيك أو اقتراحك ليصل مباشرة إلى الإدارة..."></textarea>
    </div>
    <div class="card-actions" style="margin-top:12px;">
      <button type="button" class="btn btn-primary" onclick="submitAppRatingToAdmin()">إرسال التقييم للإدارة</button>
      <button type="button" class="btn btn-outline" onclick="hideModals()">إلغاء</button>
    </div>
  `;

  if (typeof showInfoPopup === 'function') {
    showInfoPopup('تقييم التطبيق', bodyHtml);
  }
}

function submitAppRatingToAdmin() {
  const stars = Number(document.getElementById('appRatingStarsInput')?.value || 5);
  const note = (document.getElementById('appRatingNoteInput')?.value || '').trim();
  const userName = (state && (state.currentUserName || state.customerName || state.userName)) || 'مستخدم التطبيق';

  const entry = {
    id: 'rating_' + Date.now(),
    stars: stars,
    note: note || 'بدون ملاحظات نصية',
    userName: userName,
    createdAt: new Date().toLocaleString('ar-YE')
  };

  if (!state) return;
  if (!Array.isArray(state.appRatings)) state.appRatings = [];
  state.appRatings.unshift(entry);

  if (!Array.isArray(state.adminNotifications)) state.adminNotifications = [];
  state.adminNotifications.unshift({
    id: 'notif_' + Date.now(),
    type: 'app_rating',
    title: `تقييم جديد للتطبيق (${stars} ⭐)`,
    message: `قام ${userName} بتقييم التطبيق بـ ${stars} من 5${note ? ': ' + note : ''}`,
    stars: stars,
    note: note,
    read: false,
    createdAt: entry.createdAt
  });

  if (!Array.isArray(state.notifications)) state.notifications = [];
  state.notifications.unshift({
    id: entry.id,
    title: `تم إرسال تقييمك (${stars} ⭐) إلى الإدارة`,
    text: note || 'شكراً لمشاركتنا رأيك في تطبيق مشروعي.',
    createdAt: entry.createdAt
  });

  if (typeof saveState === 'function') saveState();
  sendAppRatingToSupabase({
    stars: stars,
    note: note || null,
    user_name: userName,
    created_at: new Date().toISOString()
  });

  if (typeof hideModals === 'function') hideModals();
  if (typeof renderAdminRatingsSection === 'function') renderAdminRatingsSection();
  showToast('تم إرسال تقييمك إلى الإدارة بنجاح ⭐');
}

function renderAdminRatingsSection() {
  const ratings = getAppRatingsList();
  const containerIds = ['adminAppRatingsList', 'adminRatingsContainer', 'adminNotificationsList'];
  for (const id of containerIds) {
    const el = document.getElementById(id);
    if (el) {
      if (!ratings.length) {
        el.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;">لا توجد تقييمات واردة من المستخدمين حتى الآن.</p>';
      } else {
        el.innerHTML = ratings.map(r => `
          <div class="panel" style="padding:10px;margin-bottom:8px;border:1px solid var(--border);border-radius:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong>${r.userName || 'مستخدم'}</strong>
              <span style="font-weight:700;color:var(--primary);">⭐ ${r.stars} / 5</span>
            </div>
            <p style="margin:6px 0 4px;font-size:0.86rem;">${r.note || ''}</p>
            <small style="color:var(--text-muted);">${r.createdAt || ''}</small>
          </div>
        `).join('');
      }
    }
  }
}

function injectAdminRatingsPanelIfNeeded() {
  const adminPage = document.getElementById('adminPage') || document.querySelector('[data-page="admin"], #adminSection, .admin-dashboard');
  if (!adminPage) return;
  if (document.getElementById('adminAppRatingsCard')) {
    renderAdminRatingsSection();
    return;
  }
  const card = document.createElement('div');
  card.id = 'adminAppRatingsCard';
  card.className = 'panel';
  card.style.marginTop = '12px';
  card.style.padding = '12px';
  card.innerHTML = `
    <h3 style="margin:0 0 8px;font-size:0.95rem;">⭐ تقييمات التطبيق الواردة للإدارة</h3>
    <div id="adminAppRatingsList"></div>
  `;
  adminPage.appendChild(card);
  renderAdminRatingsSection();
}

if (typeof window !== 'undefined') {
  const _origRenderCurrentPage = typeof renderCurrentPage === 'function' ? renderCurrentPage : null;
  window.renderCurrentPage = function() {
    if (_origRenderCurrentPage) {
      try { _origRenderCurrentPage(); } catch (e) {}
    }
    injectAdminRatingsPanelIfNeeded();
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectAdminRatingsPanelIfNeeded);
} else {
  injectAdminRatingsPanelIfNeeded();
}


function getRealVisitorKey(storeId) {
  try {
    let vid = localStorage.getItem('mashrooi_device_visitor_id');
    if (!vid) {
      vid = 'vis_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      localStorage.setItem('mashrooi_device_visitor_id', vid);
    }
    return `mashrooi_visited_${storeId}_${vid}`;
  } catch (e) {
    return `mashrooi_visited_${storeId}`;
  }
}

if (typeof window !== 'undefined' && typeof openStoreModal === 'function') {
  const _origOpenStoreModal = openStoreModal;
  window.openStoreModal = function(storeId) {
    const s = (state && Array.isArray(state.stores)) ? state.stores.find(x => x.id === storeId) : null;
    if (s) {
      // Undo the +1 increment if _origOpenStoreModal did one unconditionally, and count real unique visits
      const beforeVal = Number(s.visitors) || 0;
      _origOpenStoreModal.call(this, storeId);
      const visitKey = getRealVisitorKey(storeId);
      let alreadyVisited = false;
      try { alreadyVisited = localStorage.getItem(visitKey) === '1'; } catch (e) {}
      if (alreadyVisited) {
        s.visitors = beforeVal;
      } else {
        s.visitors = beforeVal + 1;
        try { localStorage.setItem(visitKey, '1'); } catch (e) {}
        if (typeof syncStoreToSupabase === 'function') {
          try { syncStoreToSupabase(s); } catch (e) {}
        }
      }
      if (typeof saveState === 'function') saveState();
      const modal = document.getElementById('storeModal');
      if (modal && modal.innerHTML) {
        modal.innerHTML = modal.innerHTML.replace(
          /<div><strong>\d+<\/strong><span>زائر<\/span><\/div>/,
          `<div><strong>${s.visitors}</strong><span>زائر</span></div>`
        );
      }
    } else {
      _origOpenStoreModal.call(this, storeId);
    }
  };
}


// V30: Order management & completed sales/revenue strictly for the project owner (seller),
// while Admin panel focuses on real visitors, app ratings, store names, store verification, and platform stats.
function sellerUpdateOrderStatus(orderId, newStatus) {
  if (!state || !Array.isArray(state.orders)) return;
  const ord = state.orders.find(o => o.id === orderId);
  if (!ord) return;
  const prevStatus = ord.status;
  ord.status = newStatus;
  if (typeof saveState === 'function') saveState();
  if (typeof syncOrderToSupabase === 'function') {
    try { syncOrderToSupabase(ord); } catch (e) {}
  }

  // Notify customer when order is ready / completed or marked incomplete
  if (!Array.isArray(state.notifications)) state.notifications = [];
  if (newStatus === 'جاهز' || newStatus === 'مكتمل') {
    state.notifications.unshift({
      id: 'ord_ready_' + Date.now(),
      title: `طلبك #${String(ord.id).replace('ord_', '')} جاهز`,
      text: `أصبح طلبك جاهزاً لدى المتجر، يمكنك متابعة التفاصيل أو الاستلام.`,
      createdAt: new Date().toLocaleString('ar-YE')
    });
    if (typeof showToast === 'function') {
      showToast(`تم تحديث الطلب إلى (${newStatus}) وإرسال إشعار للعميل 🔔`);
    }
  } else if (newStatus === 'غير مكتمل') {
    state.notifications.unshift({
      id: 'ord_inc_' + Date.now(),
      title: `تحديث حالة الطلب #${String(ord.id).replace('ord_', '')}: غير مكتمل`,
      text: `تم تسجيل حالة الطلب كـ (غير مكتمل) من قِبل صاحب المشروع.`,
      createdAt: new Date().toLocaleString('ar-YE')
    });
    if (typeof showToast === 'function') {
      showToast('تم تحديث حالة الطلب إلى: غير مكتمل وإشعار العميل 🔔');
    }
  } else if (prevStatus !== newStatus && typeof showToast === 'function') {
    showToast('تم تحديث حالة الطلب إلى: ' + newStatus);
  }

  if (typeof saveState === 'function') saveState();
  if (typeof renderAccountPage === 'function') renderAccountPage();
}

function getSellerOrdersAndStats(storeId) {
  const allOrders = (state && Array.isArray(state.orders)) ? state.orders : [];
  const mine = allOrders.filter(o => storeId && o.storeId === storeId);
  const completed = mine.filter(o => o.status === 'مكتمل' || o.status === 'جاهز');
  const salesCount = completed.reduce((sum, o) => {
    if (Array.isArray(o.items) && o.items.length) {
      return sum + o.items.reduce((s, it) => s + (Number(it.qty || it.quantity || 1) || 1), 0);
    }
    return sum + 1;
  }, 0);
  const revenue = completed.reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0);
  return { mine, completed, salesCount, revenue };
}

function renderSellerOrdersPanel(storeId) {
  const { mine, completed, salesCount, revenue } = getSellerOrdersAndStats(storeId);
  return `
    <div class="panel" id="sellerOrdersStatsPanel">
      <h3 style="margin-bottom:10px;">📦 طلبات المشروع والمبيعات</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-bottom:12px;">
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">الطلبات المكتملة</div>
          <strong style="font-size:16px;color:var(--primary);">${completed.length}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">عدد المبيعات</div>
          <strong style="font-size:16px;color:var(--primary);">${salesCount}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">قيمة المبيعات</div>
          <strong style="font-size:16px;color:var(--primary);">${revenue}</strong>
        </div>
      </div>

      ${mine.length === 0
        ? '<p style="font-size:13px;color:var(--text-muted);">لا توجد طلبات واردة على مشروعك حتى الآن.</p>'
        : mine.map(o => `
          <div style="border-bottom:1px solid var(--primary-light);padding:10px 0;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>طلب #${String(o.id || '').replace('ord_', '')}</strong> — ${o.customerName || 'عميل'}
                <div style="font-size:12px;color:var(--text-muted);">الحالة الحالية: <strong>${o.status || 'جديد'}</strong> • الإجمالي: ${o.total || o.amount || 0}</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" style="flex:none;" onclick="sellerUpdateOrderStatus('${o.id}', 'جاهز')">جاهز (إشعار للعميل)</button>
                <button type="button" class="btn btn-outline" onclick="sellerUpdateOrderStatus('${o.id}', 'مكتمل')">مكتمل</button>
                <button type="button" class="btn btn-outline" onclick="sellerUpdateOrderStatus('${o.id}', 'غير مكتمل')">غير مكتمل</button>
              </div>
            </div>
          </div>
        `).join('')
      }
    </div>
  `;
}

if (typeof window !== 'undefined') {
  const _origRenderSellerDashboard = typeof renderSellerDashboard === 'function' ? renderSellerDashboard : null;
  if (_origRenderSellerDashboard) {
    window.renderSellerDashboard = function() {
      const acc = (typeof state !== 'undefined' && state && Array.isArray(state.sellerAccounts))
        ? state.sellerAccounts.find(a =>
            (state.userName && (a.name === state.userName || a.username === state.userName)) ||
            (state.activeSellerStoreId && a.storeId === state.activeSellerStoreId)
          )
        : null;
      const ownedStore = (typeof state !== 'undefined' && state && Array.isArray(state.stores))
        ? state.stores.find(s => s.id === ((acc && acc.storeId) || state.activeSellerStoreId))
        : null;
      if (!ownedStore) {
        return `<div class="panel"><h3>حساب صاحب المشروع</h3><p style="font-size:13px;color:var(--text-muted);margin-top:6px;">لا يوجد متجر مرتبط بحسابك الحالي.</p></div>`;
      }
      state.activeSellerStoreId = ownedStore.id;
      const baseHtml = _origRenderSellerDashboard.call(this);
      return baseHtml + renderSellerOrdersPanel(ownedStore.id);
    };
  }

  const _origRenderAdminDashboard = typeof renderAdminDashboard === 'function' ? renderAdminDashboard : null;
  if (_origRenderAdminDashboard) {
    window.renderAdminDashboard = function() {
      const fullHtml = _origRenderAdminDashboard.call(this);
      // Remove the admin orders management block so order management stays exclusively with project owners
      return fullHtml.replace(/<div class="panel">\s*<h3[^>]*>📦 إدارة الطلبات[\s\S]*?<\/div>\s*(?=<div class="panel">)/m, '');
    };
  }
}


// V32 Definitive Admin Dashboard & Ratings Renderer:
// - Admin panel strictly shows: real total visitors, stores count, store names, store verification, and incoming app ratings.
// - No fake visitors, no sales/orders management in Admin panel (those belong to Seller dashboard).
// - Explicitly renders incoming app ratings items inside #adminAppRatingsList so ratings are visible and readable.
function renderAdminAppRatingsItems(ratings) {
  const list = Array.isArray(ratings) ? ratings : [];
  if (list.length === 0) {
    return '<p style="font-size:13px;color:var(--text-muted);">لا توجد تقييمات واردة للتطبيق حتى الآن.</p>';
  }
  return list.map((r, idx) => {
    const starsNum = Number(r.stars || r.rating || 5) || 5;
    const starText = '★'.repeat(Math.max(1, Math.min(5, starsNum))) + '☆'.repeat(Math.max(0, 5 - Math.max(1, Math.min(5, starsNum))));
    const userLabel = r.userName || r.user_name || r.customerName || 'مستخدم';
    const noteText = r.note || r.comment || r.message || 'بدون ملاحظة نصية';
    const dateText = r.createdAt || r.created_at || r.date || '';
    return `
      <div style="border-bottom:1px solid var(--primary-light);padding:10px 0;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>#${idx + 1} • ${userLabel}</strong>
          <span style="color:#d97706;font-weight:700;font-size:13px;">${starText} (${starsNum}/5)</span>
        </div>
        <p style="margin:6px 0 2px;font-size:13px;color:var(--text-main);">${noteText}</p>
        ${dateText ? `<div style="font-size:11px;color:var(--text-muted);">${dateText}</div>` : ''}
      </div>
    `;
  }).join('');
}

window.renderAdminDashboard = function() {
  const stores = (typeof state !== 'undefined' && Array.isArray(state.stores)) ? state.stores : [];
  const ratings = (typeof state !== 'undefined' && Array.isArray(state.appRatings)) ? state.appRatings : [];
  const realTotalVisitors = stores.reduce((sum, s) => sum + (Number(s.visitors) || 0), 0);

  return `
    <div class="panel">
      <h3 style="margin-bottom:10px;">📊 إحصائيات لوحة الإدارة</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">عدد الزوار الحقيقيين</div>
          <strong style="font-size:16px;color:var(--primary);">${realTotalVisitors}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">عدد المتاجر</div>
          <strong style="font-size:16px;color:var(--primary);">${stores.length}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">تقييمات التطبيق</div>
          <strong style="font-size:16px;color:var(--primary);">${ratings.length}</strong>
        </div>
      </div>
    </div>

    <div class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin-bottom:0;">إعداد كلمة مرور لوحة الإدارة</h3>
        <button type="button" class="section-link" id="toggleAdminDashPassBtn" onclick="toggleAdminDashPassVisibility()">إظهار الحالية</button>
      </div>
      <div class="form-group">
        <label>كلمة المرور الحالية / الجديدة للوحة الإدارة</label>
        <input id="adminNewPassInput" type="password" class="form-control" autocomplete="off" value="${(typeof state !== 'undefined' && state.adminPassword) ? state.adminPassword : ''}" />
      </div>
      <button class="btn btn-primary" onclick="updateAdminPassword()">حفظ كلمة مرور الإدارة</button>
    </div>

    <div class="panel">
      <h3 style="margin-bottom:10px;"><img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" /> المتاجر والتوثيق (${stores.length})</h3>
      ${stores.length === 0
        ? '<p style="font-size:13px;color:var(--text-muted);">لا توجد متاجر مسجلة حالياً.</p>'
        : stores.map(s => `
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--primary-light);padding:10px 0;gap:8px;flex-wrap:wrap;">
            <div>
              <strong>${s.name || 'متجر'}</strong>
              <div style="font-size:12px;color:var(--text-muted);">الزوار الحقيقيون: ${Number(s.visitors) || 0}</div>
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              ${typeof renderStoreVerifiedBadge === 'function' ? renderStoreVerifiedBadge(s, 15) : ''}
              <button type="button" class="btn btn-primary" style="flex:none;" onclick="pendingSelectedVerifyPlan='monthly'; supportApproveStoreVerification('${s.id}')">توثيق شهر (600)</button>
              <button type="button" class="btn btn-outline" onclick="pendingSelectedVerifyPlan='lifetime'; supportApproveStoreVerification('${s.id}')">مدى الحياة (1500)</button>
              <button class="btn ${s.approved ? 'btn-outline' : 'btn-primary'}" onclick="toggleStoreApproval('${s.id}')">
                ${s.approved ? 'معتمد ✅' : 'اعتماد'}
              </button>
              <button type="button" class="btn btn-outline" style="color:var(--danger);border-color:var(--danger);" onclick="adminConfirmDeleteStore('${s.id}')">🗑️ حذف المتجر</button>
            </div>
          </div>
        `).join('')
      }
    </div>

    <div class="panel" id="adminAppRatingsCard">
      <h3 style="margin-bottom:10px;">⭐ تقييمات التطبيق الواردة (${ratings.length})</h3>
      <div id="adminAppRatingsList">${renderAdminAppRatingsItems(ratings)}</div>
    </div>
  `;
};

if (typeof window !== 'undefined' && typeof renderAccountPage === 'function') {
  const _origRenderAccountPageV32 = renderAccountPage;
  window.renderAccountPage = function() {
    _origRenderAccountPageV32.apply(this, arguments);
    if (typeof state !== 'undefined' && state.role === 'admin') {
      const box = document.getElementById('adminAppRatingsList');
      if (box) {
        box.innerHTML = renderAdminAppRatingsItems(Array.isArray(state.appRatings) ? state.appRatings : []);
      }
    }
  };
}


function refreshFontPreviewLine(scaleVal) {
  const prefs = typeof getAppPrefs === 'function' ? getAppPrefs() : { fontId: 'official', fontScale: 1 };
  const chosen = FONT_OPTIONS.find(f => f.id === prefs.fontId) || FONT_OPTIONS[0];
  const scale = Number(scaleVal || prefs.fontScale || 1);
  const previewEl = document.getElementById('liveFontSizePreviewLine');
  if (previewEl) {
    previewEl.style.fontFamily = chosen.css;
    previewEl.style.fontSize = (16 * scale).toFixed(1) + 'px';
    const badgeEl = document.getElementById('liveFontScaleValue');
    if (badgeEl) badgeEl.textContent = Math.round(scale * 100) + '%';
  }
}

(function enhanceFontSizeControls() {
  const origSetFontScale = typeof window.setFontScale === 'function' ? window.setFontScale : null;
  window.setFontScale = function(val) {
    const num = Math.max(0.75, Math.min(1.5, Number(val) || 1));
    if (origSetFontScale) {
      try { origSetFontScale(num); } catch (e) {}
    } else {
      const prefs = typeof getAppPrefs === 'function' ? getAppPrefs() : { fontId: 'official', fontScale: 1 };
      prefs.fontScale = num;
      localStorage.setItem('mashrooi_prefs_v1', JSON.stringify(prefs));
      if (typeof applyAppPrefs === 'function') applyAppPrefs();
    }
    document.documentElement.style.setProperty('--font-scale', String(num));
    document.documentElement.style.fontSize = (16 * num).toFixed(2) + 'px';
    refreshFontPreviewLine(num);
  };

  function injectPreviewLineIntoModal() {
    const modalIds = ['fontModal', 'fontAndSizeModal', 'dynamicInfoModal'];
    for (const id of modalIds) {
      const box = document.getElementById(id);
      if (box && !box.classList.contains('hidden')) {
        if (!box.querySelector('#liveFontSizePreviewLine')) {
          const prefs = typeof getAppPrefs === 'function' ? getAppPrefs() : { fontId: 'official', fontScale: 1 };
          const pct = Math.round((prefs.fontScale || 1) * 100);
          const wrapper = document.createElement('div');
          wrapper.style.margin = '10px 0 12px';
          wrapper.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);margin-bottom:4px;">
              <span>معاينة حجم الخط المباشرة:</span>
              <strong id="liveFontScaleValue" style="color:var(--primary);">${pct}%</strong>
            </div>
            <div id="liveFontSizePreviewLine" class="font-preview-line">سطر معاينة: كلما رفعتِ المؤشر كبر الخط، وكلما خفضتِه صغر الخط بوضوح.</div>
            <input id="liveFontScaleSlider" type="range" min="0.80" max="1.35" step="0.05" value="${prefs.fontScale || 1}" style="width:100%;accent-color:var(--primary);" />
          `;
          box.appendChild(wrapper);
          const slider = wrapper.querySelector('#liveFontScaleSlider');
          if (slider) {
            slider.addEventListener('input', (ev) => {
              window.setFontScale(Number(ev.target.value));
            });
          }
        }
        refreshFontPreviewLine();
      }
    }
  }

  const obs = new MutationObserver(() => {
    setTimeout(injectPreviewLineIntoModal, 20);
  });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    });
  }

  // Global fallback listener for any ✕ button inside modals or drawers
  document.addEventListener('click', function(ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest('button, .icon-btn') : null;
    if (!btn) return;
    const txt = (btn.textContent || '').trim();
    if (txt === '✕' || txt === '×') {
      if (btn.closest('.side-drawer') || btn.classList.contains('close-drawer-btn')) {
        ev.preventDefault();
        ev.stopPropagation();
        if (typeof closeSidebar === 'function') closeSidebar();
      } else if (btn.closest('.modal-card') || btn.classList.contains('close-modal-btn')) {
        ev.preventDefault();
        ev.stopPropagation();
        if (typeof hideModals === 'function') hideModals();
      }
    }
  }, true);
})();


(function syncAllowedCategories() {
  const allowedIds = new Set(CATEGORIES.map(c => c.id));
  if (typeof state !== 'undefined' && state) {
    if (state.selectedCategory && state.selectedCategory !== 'all' && !allowedIds.has(state.selectedCategory)) {
      state.selectedCategory = 'all';
    }
    if (Array.isArray(state.products)) {
      state.products = state.products.filter(p => !p.category || allowedIds.has(p.category));
    }
    if (Array.isArray(state.stores)) {
      state.stores = state.stores.filter(s => !s.category || allowedIds.has(s.category));
    }
  }
  const origRenderHome = typeof window.renderHome === 'function' ? window.renderHome : null;
  if (origRenderHome) {
    window.renderHome = function() {
      const res = origRenderHome.apply(this, arguments);
      document.querySelectorAll('.cat-card .icon').forEach((el, idx) => {
        const raw = (el.textContent || '').trim();
        if (raw && (raw.startsWith('http') || raw.startsWith('./') || raw.startsWith('assets/'))) {
          el.innerHTML = renderCategoryIcon(raw, CATEGORIES[idx]?.name || '');
        }
      });
      return res;
    };
  }
})();


(function keepDrawerSvgThemeIcon() {
  const origSync = typeof window.syncDrawerThemeLabel === 'function' ? window.syncDrawerThemeLabel : null;
  window.syncDrawerThemeLabel = function() {
    if (origSync) {
      try { origSync.apply(this, arguments); } catch (e) {}
    }
    const iconEl = document.getElementById('drawerDarkIcon');
    const lblEl = document.getElementById('drawerDarkLabel');
    const isDark = document.body.classList.contains('dark-mode') || (typeof state !== 'undefined' && state && state.darkMode);
    if (iconEl) {
      iconEl.innerHTML = isDark
        ? '<svg class="moon-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
        : '<svg class="sun-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg><svg class="moon-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    }
    if (lblEl) {
      lblEl.textContent = isDark ? 'الوضع الليلي' : 'الوضع النهاري';
    }
  };
  document.addEventListener('DOMContentLoaded', () => setTimeout(window.syncDrawerThemeLabel, 50));
})();


(function handleFavoritesRemovalSafely() {
  const origNav = typeof window.navigateTo === 'function' ? window.navigateTo : null;
  if (origNav) {
    window.navigateTo = function(page) {
      if (page === 'favorites') {
        return origNav.call(this, 'home');
      }
      return origNav.apply(this, arguments);
    };
  }
})();


(function applyMashrooiBrandLogo() {
  const LOGO_URL = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNDAgMjQwIiB3aWR0aD0iMjQwIiBoZWlnaHQ9IjI0MCIgZmlsbD0ibm9uZSI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJnU29mdCIgeDE9IjIwIiB5MT0iMjAiIHgyPSIyMjAiIHkyPSIyMjAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0Y0RkJGNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNFMkYyRTgiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImVtZXJhbGRNYWluIiB4MT0iNDgiIHkxPSI0NCIgeDI9IjE5MiIgeTI9IjE5NiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMzU3RjVBIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iNTUlIiBzdG9wLWNvbG9yPSIjMjc2MzQ1Ii8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzE5NDQyRSIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZ29sZEFjY2VudCIgeDE9IjgwIiB5MT0iNTIiIHgyPSIxNjAiIHkyPSIxMzIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0YzRDA3OCIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNEOUE3NEEiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgoKICA8IS0tIFJvdW5kZWQgU3F1YXJlIEJhc2UgLS0+CiAgPHJlY3QgeD0iMTIiIHk9IjEyIiB3aWR0aD0iMjE2IiBoZWlnaHQ9IjIxNiIgcng9IjU0IiBmaWxsPSJ1cmwoI2JnU29mdCkiLz4KICA8cmVjdCB4PSIxNCIgeT0iMTQiIHdpZHRoPSIyMTIiIGhlaWdodD0iMjEyIiByeD0iNTIiIHN0cm9rZT0iIzJFNkY0RSIgc3Ryb2tlLW9wYWNpdHk9IjAuMTYiIHN0cm9rZS13aWR0aD0iMyIvPgoKICA8IS0tIFN1YnRsZSBEZWNvcmF0aXZlIEhhbG8gLS0+CiAgPGNpcmNsZSBjeD0iMTIwIiBjeT0iMTE2IiByPSI3NiIgZmlsbD0iIzJFNkY0RSIgZmlsbC1vcGFjaXR5PSIwLjA2Ii8+CgogIDwhLS0gTW9kZXJuIFN0b3JlZnJvbnQgQ2Fub3B5IC8gQXduaW5nIC0tPgogIDxwYXRoIGQ9Ik01NiA5NiBDNTYgODIsIDY2IDcyLCA4MCA3MiBIMTYwIEMxNzQgNzIsIDE4NCA4MiwgMTg0IDk2IFYxMDUgQzE4NCAxMTQsIDE3NiAxMjEsIDE2NyAxMjEgQzE2MCAxMjEsIDE1NCAxMTcsIDE1MSAxMTEgQzE0OCAxMTcsIDE0MiAxMjEsIDEzNSAxMjEgQzEyOCAxMjEsIDEyMyAxMTcsIDEyMCAxMTEgQzExNyAxMTcsIDExMiAxMjEsIDEwNSAxMjEgQzk4IDEyMSwgOTIgMTE3LCA4OSAxMTEgQzg2IDExNywgODAgMTIxLCA3MyAxMjEgQzY0IDEyMSwgNTYgMTE0LCA1NiAxMDUgVjk2IFoiIGZpbGw9InVybCgjZW1lcmFsZE1haW4pIi8+CgogIDwhLS0gQXduaW5nIFN0cmlwZXMgLS0+CiAgPHBhdGggZD0iTTkwIDcyIEgxMDggTDEwNCAxMTIgQzEwMCAxMTgsIDkyIDExOCwgODkgMTExIEw5MCA3MiBaIiBmaWxsPSIjRkZGRkZGIiBmaWxsLW9wYWNpdHk9IjAuMjIiLz4KICA8cGF0aCBkPSJNMTMyIDcyIEgxNTAgTDE1MSAxMTEgQzE0OCAxMTgsIDE0MCAxMTgsIDEzNiAxMTIgTDEzMiA3MiBaIiBmaWxsPSIjRkZGRkZGIiBmaWxsLW9wYWNpdHk9IjAuMjIiLz4KCiAgPCEtLSBTdG9yZSBCb2R5IC0tPgogIDxwYXRoIGQ9Ik02OCAxMTggSDE3MiBWMTY2IEMxNzIgMTc2LCAxNjQgMTg0LCAxNTQgMTg0IEg4NiBDNzYgMTg0LCA2OCAxNzYsIDY4IDE2NiBWMTE4IFoiIGZpbGw9InVybCgjZW1lcmFsZE1haW4pIi8+CgogIDwhLS0gRWxlZ2FudCBBcmNoZWQgRG9vcndheSAtLT4KICA8cGF0aCBkPSJNMTAzIDE4NCBWMTQ5IEMxMDMgMTM5LjYsIDExMC42IDEzMiwgMTIwIDEzMiBDMTI5LjQgMTMyLCAxMzcgMTM5LjYsIDEzNyAxNDkgVjE4NCBIMTAzIFoiIGZpbGw9IiNGRkZERjciLz4KCiAgPCEtLSBHb2xkZW4gU3BhcmsgLyBTdGFyIEVtYmxlbSBBYm92ZSBTdG9yZSAtLT4KICA8cGF0aCBkPSJNMTIwIDM0IEwxMjQuNSA0NS41IEwxMzYgNTAgTDEyNC41IDU0LjUgTDEyMCA2NiBMMTE1LjUgNTQuNSBMMTA0IDUwIEwxMTUuNSA0NS41IFoiIGZpbGw9InVybCgjZ29sZEFjY2VudCkiLz4KICA8Y2lyY2xlIGN4PSI4MyIgY3k9IjU0IiByPSIzLjUiIGZpbGw9IiNEOUE3NEEiIGZpbGwtb3BhY2l0eT0iMC43NSIvPgogIDxjaXJjbGUgY3g9IjE1NyIgY3k9IjU0IiByPSIzLjUiIGZpbGw9IiNEOUE3NEEiIGZpbGwtb3BhY2l0eT0iMC43NSIvPgoKICA8IS0tIFN0b3JlIFdpbmRvdyBBY2NlbnRzIC0tPgogIDxyZWN0IHg9IjgwIiB5PSIxMzYiIHdpZHRoPSIxNCIgaGVpZ2h0PSIyMiIgcng9IjQiIGZpbGw9IiNFOEY0RUMiIGZpbGwtb3BhY2l0eT0iMC45Ii8+CiAgPHJlY3QgeD0iMTQ2IiB5PSIxMzYiIHdpZHRoPSIxNCIgaGVpZ2h0PSIyMiIgcng9IjQiIGZpbGw9IiNFOEY0RUMiIGZpbGwtb3BhY2l0eT0iMC45Ii8+Cjwvc3ZnPg==";
  function replaceBrandLogos() {
    document.querySelectorAll('.brand-logo').forEach(el => {
      const txt = (el.textContent || '').trim();
      if (!el.querySelector('img') && (txt === 'م' || txt === '')) {
        el.innerHTML = '<img src="' + LOGO_URL + '" alt="شعار مشروعي" loading="eager" />';
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', replaceBrandLogos);
  } else {
    replaceBrandLogos();
  }
  const obs = new MutationObserver(() => setTimeout(replaceBrandLogos, 20));
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    });
  }
})();


(function enforceStrictSellerIsolationAndCategoryFilter() {
  function getCurrentSellerStoreId() {
    if (typeof state === 'undefined' || !state || state.role !== 'seller') return null;
    const acc = (state.sellerAccounts || []).find(a =>
      (state.userName && (a.name === state.userName || a.username === state.userName)) ||
      (state.activeSellerStoreId && a.storeId === state.activeSellerStoreId)
    );
    return (acc && acc.storeId) || state.activeSellerStoreId || null;
  }

  ['deleteProduct', 'toggleProductHidden', 'duplicateProductQuick', 'quickEditProduct'].forEach(fnName => {
    const orig = typeof window[fnName] === 'function' ? window[fnName] : null;
    if (!orig) return;
    window[fnName] = function(prodId) {
      const sellerStoreId = getCurrentSellerStoreId();
      if (sellerStoreId && typeof state !== 'undefined' && Array.isArray(state.products)) {
        const prod = state.products.find(p => p.id === prodId);
        if (!prod || prod.storeId !== sellerStoreId) {
          if (typeof showToast === 'function') showToast('لا يمكنك تعديل منتجات متجر آخر');
          return;
        }
      }
      return orig.apply(this, arguments);
    };
  });

  ['updateOrderStatusInSupabase', 'sellerUpdateOrderStatus'].forEach(fnName => {
    const orig = typeof window[fnName] === 'function' ? window[fnName] : null;
    if (!orig) return;
    window[fnName] = function(orderId) {
      const sellerStoreId = getCurrentSellerStoreId();
      if (sellerStoreId && typeof state !== 'undefined' && Array.isArray(state.orders)) {
        const ord = state.orders.find(o => o.id === orderId);
        if (!ord || ord.storeId !== sellerStoreId) {
          if (typeof showToast === 'function') showToast('لا يمكنك إدارة طلبات متجر آخر');
          return;
        }
      }
      return orig.apply(this, arguments);
    };
  });

  const origSelectCat = typeof window.selectCategory === 'function' ? window.selectCategory : null;
  window.selectCategory = function(catId) {
    if (typeof state !== 'undefined' && state) {
      state.selectedCategory = catId || 'all';
    }
    if (origSelectCat) {
      try { origSelectCat.apply(this, arguments); } catch (e) {}
    }
    const main = document.getElementById('mainContent');
    if (!main || !catId || catId === 'all') return;

    const catObj = (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES))
      ? CATEGORIES.find(c => c.id === catId)
      : null;
    const catName = catObj ? catObj.name : catId;
    const allProds = (typeof state !== 'undefined' && Array.isArray(state.products)) ? state.products : [];
    const matched = allProds.filter(p => !p.hidden && (p.category === catId || p.categoryName === catName));

    const cardsHtml = matched.length > 0
      ? matched.map(p => typeof renderProductCard === 'function' ? renderProductCard(p) : `
          <div class="product-card">
            <img src="${p.img || './assets/cat-other.png'}" alt="${p.name}" style="width:100%;height:150px;object-fit:cover;border-radius:12px;" />
            <h4 style="margin-top:8px;">${p.name}</h4>
            <p style="font-size:12px;color:var(--text-muted);">${p.description || ''}</p>
            <strong style="color:var(--primary);">${typeof formatYER === 'function' ? formatYER(p.price || 0) : (p.price || 0)}</strong>
          </div>
        `).join('')
      : `<div class="panel" style="text-align:center;padding:24px;">
           <h3 style="margin-bottom:6px;">لا توجد منتجات في قسم "${catName}" حتى الآن</h3>
           <p style="font-size:13px;color:var(--text-muted);">لم يتم إضافة أي منتجات تحت تصنيف ${catName} حالياً.</p>
         </div>`;

    main.innerHTML = `
      <div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <div>
          <h3>قسم ${catName}</h3>
          <small style="color:var(--text-muted);">عدد المنتجات: ${matched.length}</small>
        </div>
        <button type="button" class="btn btn-outline" onclick="navigateTo('categories')">← العودة للتصنيفات</button>
      </div>
      ${matched.length > 0 ? `<div class="products-grid">${cardsHtml}</div>` : cardsHtml}
    `;
  };
})();


(function enforceStrictOrderOwnershipOnRender() {
  function resolveSellerStoreId() {
    if (typeof state === 'undefined' || !state || state.role !== 'seller') return null;
    const acc = (state.sellerAccounts || []).find(a =>
      (state.userName && (a.name === state.userName || a.username === state.userName)) ||
      (state.activeSellerStoreId && a.storeId === state.activeSellerStoreId)
    );
    const candidateId = (acc && acc.storeId) || state.activeSellerStoreId || null;
    const validStore = candidateId && Array.isArray(state.stores) ? state.stores.find(s => s.id === candidateId) : null;
    return validStore ? validStore.id : null;
  }

  const origGetStats = typeof window.getSellerOrdersAndStats === 'function' ? window.getSellerOrdersAndStats : null;
  if (origGetStats) {
    window.getSellerOrdersAndStats = function(storeId) {
      const sellerStoreId = resolveSellerStoreId();
      const targetId = state && state.role === 'seller' ? sellerStoreId : storeId;
      if (!targetId) {
        return { mine: [], completed: [], salesCount: 0, revenue: 0 };
      }
      const allOrders = (typeof state !== 'undefined' && Array.isArray(state.orders)) ? state.orders : [];
      const mine = allOrders.filter(o => o && (o.storeId === targetId || o.store_id === targetId));
      const completed = mine.filter(o => o.status === 'مكتمل' || o.status === 'جاهز');
      const salesCount = completed.reduce((sum, o) => {
        if (Array.isArray(o.items) && o.items.length) {
          return sum + o.items.reduce((s, it) => s + (Number(it.qty || it.quantity || 1) || 1), 0);
        }
        return sum + 1;
      }, 0);
      const revenue = completed.reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0);
      return { mine, completed, salesCount, revenue };
    };
  }
})();


(function enforceSingleListCategoryView() {
  window.selectCategory = function(catId) {
    if (typeof state !== 'undefined' && state) {
      state.selectedCategory = catId || 'all';
      if (typeof saveState === 'function') {
        try { saveState(); } catch (e) {}
      }
    }
    const main = document.getElementById('mainContent');
    if (!main) return;

    if (!catId || catId === 'all') {
      if (typeof navigateTo === 'function') navigateTo('categories');
      return;
    }

    const catObj = (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES))
      ? CATEGORIES.find(c => c.id === catId || c.name === catId)
      : null;
    const resolvedId = catObj ? catObj.id : catId;
    const catName = catObj ? catObj.name : catId;

    const allProds = (typeof state !== 'undefined' && Array.isArray(state.products)) ? state.products : [];
    const matched = allProds.filter(p => !p || !p.hidden ? (p && (p.category === resolvedId || p.category === catId || p.categoryName === catName)) : false);

    const listHtml = matched.length > 0
      ? `<div class="category-single-list">${matched.map(p => {
          const storeObj = (typeof state !== 'undefined' && Array.isArray(state.stores))
            ? state.stores.find(s => s.id === p.storeId)
            : null;
          const priceLabel = typeof formatYER === 'function' ? formatYER(p.price || 0) : `${p.price || 0} ر.ي`;
          return `
            <div class="category-list-row">
              <img src="${p.img || './assets/cat-other.png'}" alt="${p.name || 'منتج'}" />
              <div class="category-list-info">
                <div style="font-weight:700;font-size:14px;">${p.name || 'منتج'}</div>
                ${storeObj ? `<div style="font-size:11px;color:var(--text-muted);margin-top:2px;">المتجر: ${storeObj.name}</div>` : ''}
                ${p.description ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${p.description}</div>` : ''}
                <div style="color:var(--primary);font-weight:700;font-size:13px;margin-top:4px;">${priceLabel}</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;">
                ${typeof openProductModal === 'function' ? `<button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="openProductModal('${p.id}')">التفاصيل</button>` : ''}
                ${typeof addToCart === 'function' ? `<button type="button" class="btn btn-primary" style="padding:6px 10px;font-size:12px;" onclick="addToCart('${p.id}')">إضافة</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}</div>`
      : `<div class="panel" style="text-align:center;padding:24px;">
           <h3 style="margin-bottom:6px;">لا توجد منتجات في قسم "${catName}" حتى الآن</h3>
           <p style="font-size:13px;color:var(--text-muted);">لم يتم إضافة أي منتجات تحت هذا القسم حالياً.</p>
         </div>`;

    main.innerHTML = `
      <div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <div>
          <h3>${catName}</h3>
          <small style="color:var(--text-muted);">عدد المنتجات: ${matched.length}</small>
        </div>
        <button type="button" class="btn btn-outline" onclick="navigateTo('categories')">← التصنيفات</button>
      </div>
      ${listHtml}
    `;
  };
})();


(function enforcePureCategoryProductsScreen() {
  window.selectCategory = function(catId) {
    if (!catId || catId === 'all') {
      if (typeof navigateTo === 'function') navigateTo('categories');
      return;
    }
    if (typeof currentPage !== 'undefined') {
      currentPage = 'category';
    }
    if (typeof state !== 'undefined' && state) {
      state.selectedCategory = catId;
      if (typeof saveState === 'function') {
        try { saveState(); } catch (e) {}
      }
    }

    const main = document.getElementById('mainContent');
    if (!main) return;

    const catObj = (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES))
      ? CATEGORIES.find(c => c.id === catId || c.name === catId)
      : null;
    const resolvedId = catObj ? catObj.id : catId;
    const catName = catObj ? catObj.name : catId;

    const allProds = (typeof state !== 'undefined' && Array.isArray(state.products)) ? state.products : [];
    const matched = allProds.filter(p =>
      p && !p.hidden && (p.category === resolvedId || p.category === catId || p.categoryName === catName)
    );

    const listHtml = matched.length > 0
      ? `<div class="category-single-list">${matched.map(p => {
          const storeObj = (typeof state !== 'undefined' && Array.isArray(state.stores))
            ? state.stores.find(s => s.id === p.storeId)
            : null;
          const priceLabel = typeof formatYER === 'function' ? formatYER(p.price || 0) : `${p.price || 0} ر.ي`;
          const imgSrc = p.img || p.image || './assets/cat-other.png';
          return `
            <div class="category-list-row">
              <img src="${imgSrc}" alt="${p.name || 'منتج'}" />
              <div class="category-list-info">
                <div style="font-weight:700;font-size:14px;">${p.name || 'منتج'}</div>
                ${storeObj ? `<div style="font-size:11px;color:var(--text-muted);margin-top:2px;">المتجر: ${storeObj.name}</div>` : ''}
                ${p.description ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${p.description}</div>` : ''}
                <div style="color:var(--primary);font-weight:700;font-size:13px;margin-top:4px;">${priceLabel}</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;">
                ${typeof openProductModal === 'function' ? `<button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="openProductModal('${p.id}')">التفاصيل</button>` : ''}
                ${typeof addToCart === 'function' ? `<button type="button" class="btn btn-primary" style="padding:6px 10px;font-size:12px;" onclick="addToCart('${p.id}')">إضافة</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}</div>`
      : `<div class="panel" style="text-align:center;padding:24px;">
           <h3 style="margin-bottom:6px;">لا توجد منتجات في قسم "${catName}" حتى الآن</h3>
           <p style="font-size:13px;color:var(--text-muted);">لم يتم إضافة أي منتجات تحت هذا القسم حالياً.</p>
         </div>`;

    main.innerHTML = `
      <div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <div>
          <h3>${catName}</h3>
          <small style="color:var(--text-muted);">عدد المنتجات: ${matched.length}</small>
        </div>
        <button type="button" class="btn btn-outline" onclick="navigateTo('categories')">← التصنيفات</button>
      </div>
      ${listHtml}
    `;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Prevent background sync or re-renders from overwriting an active category view with renderHome()
  const origRenderHome = typeof window.renderHome === 'function' ? window.renderHome : null;
  if (origRenderHome) {
    window.renderHome = function() {
      if (typeof currentPage !== 'undefined' && currentPage === 'category' && typeof state !== 'undefined' && state && state.selectedCategory && state.selectedCategory !== 'all') {
        window.selectCategory(state.selectedCategory);
        return;
      }
      return origRenderHome.apply(this, arguments);
    };
  }
})();


(function enforceAbsoluteSellerOrdersIsolationV47() {
  function resolveLoggedInSellerAccount() {
    if (typeof state === 'undefined' || !state || state.role !== 'seller') return null;
    const accounts = Array.isArray(state.sellerAccounts) ? state.sellerAccounts : [];
    const byUser = state.userName
      ? accounts.find(a =>
          (a.name && a.name.trim() === state.userName.trim()) ||
          (a.username && (a.username.trim() === state.userName.trim() || a.username.replace(/^@/, '').trim() === state.userName.replace(/^@/, '').trim()))
        )
      : null;
    if (byUser) return byUser;
    if (state.activeSellerStoreId) {
      return accounts.find(a => a.storeId === state.activeSellerStoreId) || null;
    }
    return null;
  }

  function resolveStrictSellerStoreId() {
    if (typeof state === 'undefined' || !state || state.role !== 'seller') return null;
    const acc = resolveLoggedInSellerAccount();
    const candidateId = (acc && acc.storeId) || state.activeSellerStoreId || null;
    if (!candidateId) return null;
    const stores = Array.isArray(state.stores) ? state.stores : [];
    const found = stores.find(s => s && s.id === candidateId);
    if (found) {
      state.activeSellerStoreId = found.id;
      return found.id;
    }
    // If seller has a storeId (e.g. newly registered or matched by handle/name), keep it strictly
    if (acc && acc.storeId) {
      state.activeSellerStoreId = acc.storeId;
      return acc.storeId;
    }
    return null;
  }

  function purgeNonOwnedOrdersForSeller() {
    const sellerStoreId = resolveStrictSellerStoreId();
    if (!sellerStoreId || typeof state === 'undefined' || !state) return null;
    if (!Array.isArray(state.orders)) state.orders = [];
    state.orders = state.orders.filter(o => o && (o.storeId === sellerStoreId || o.store_id === sellerStoreId));
    return sellerStoreId;
  }

  const origLoadOrders = typeof window.loadOrdersFromSupabase === 'function' ? window.loadOrdersFromSupabase : null;
  window.loadOrdersFromSupabase = async function(storeId = null) {
    if (typeof state !== 'undefined' && state && state.role === 'seller') {
      const ownedId = purgeStrictSellerStoreId();
      if (!ownedId) {
        state.orders = [];
        return;
      }
      storeId = ownedId;
    }
    if (origLoadOrders) {
      await origLoadOrders.call(this, storeId);
    }
    if (typeof state !== 'undefined' && state && state.role === 'seller') {
      purgeNonOwnedOrdersForSeller();
    }
  };

  function purgeStrictSellerStoreId() {
    return purgeNonOwnedOrdersForSeller();
  }

  window.getSellerOrdersAndStats = function(storeId) {
    const isSeller = typeof state !== 'undefined' && state && state.role === 'seller';
    const targetId = isSeller ? purgeStrictSellerStoreId() : storeId;
    const allOrders = (typeof state !== 'undefined' && Array.isArray(state.orders)) ? state.orders : [];
    const mine = targetId
      ? allOrders.filter(o => o && (o.storeId === targetId || o.store_id === targetId))
      : [];
    const completed = mine.filter(o => o.status === 'مكتمل' || o.status === 'جاهز');
    const salesCount = completed.reduce((sum, o) => {
      if (Array.isArray(o.items) && o.items.length) {
        return sum + o.items.reduce((s, it) => s + (Number(it.qty || it.quantity || 1) || 1), 0);
      }
      return sum + 1;
    }, 0);
    const revenue = completed.reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0);
    return { mine, completed, salesCount, revenue };
  };

  const origRenderSellerDash = typeof window.renderSellerDashboard === 'function' ? window.renderSellerDashboard : null;
  if (origRenderSellerDash) {
    window.renderSellerDashboard = function() {
      const ownedId = purgeStrictSellerStoreId();
      const html = origRenderSellerDash.call(this);
      if (!ownedId) return html;
      return html;
    };
  }
})();


(function enableAlwaysOnAutoSyncV49() {
  async function loadProductsFromSupabaseIfMissing() {
    if (typeof loadProductsFromSupabase === 'function') {
      await loadProductsFromSupabase();
      return;
    }
    if (typeof supabaseClient === 'undefined' || !supabaseClient) return;
    try {
      const { data, error } = await supabaseClient.from("products").select("*");
      if (error || !Array.isArray(data)) return;
      if (typeof state !== 'undefined' && state) {
        if (!Array.isArray(state.products)) state.products = [];
        data.forEach(row => {
          const mapped = {
            id: row.id,
            storeId: row.store_id,
            name: row.name || "منتج",
            category: row.category || "local",
            price: Number(row.price) || 0,
            oldPrice: row.old_price ? Number(row.old_price) : null,
            stock: Number(row.stock) || 0,
            preorder: Boolean(row.preorder),
            prepTime: row.prep_time || "جاهز للتسليم",
            options: row.options ? String(row.options).split(" | ").filter(Boolean) : [],
            image: row.image || "./assets/cat-other.png",
            img: row.image || "./assets/cat-other.png",
            description: row.description || "",
            trending: Boolean(row.trending),
            hidden: Boolean(row.hidden)
          };
          const idx = state.products.findIndex(p => p.id === mapped.id);
          if (idx >= 0) state.products[idx] = Object.assign({}, state.products[idx], mapped);
          else state.products.unshift(mapped);
        });
        if (typeof saveState === 'function') saveState();
      }
    } catch (e) {
      console.warn("Auto product sync note:", e && e.message ? e.message : e);
    }
  }

  let isSyncingNow = false;
  async function runAutomaticCloudSync(silent = true) {
    if (isSyncingNow) return;
    isSyncingNow = true;
    try {
      if (typeof loadStoresFromSupabase === 'function') await loadStoresFromSupabase();
      await loadProductsFromSupabaseIfMissing();
      if (typeof loadOrdersFromSupabase === 'function') await loadOrdersFromSupabase();
      if (typeof updateBadges === 'function') updateBadges();
      const activeEl = document.activeElement;
      const isEditingField = activeEl && (
        activeEl.tagName === 'INPUT' ||
        activeEl.tagName === 'TEXTAREA' ||
        activeEl.tagName === 'SELECT' ||
        activeEl.isContentEditable
      );
      const isSellerEditingForm = (
        typeof currentPage !== 'undefined' &&
        currentPage === 'account' &&
        typeof state !== 'undefined' && state &&
        state.role === 'seller' &&
        (state.sellerTab === 'publish' || state.sellerTab === 'profile')
      );
      const hasOpenModal = !!document.querySelector('#modalOverlay:not(.hidden)');

      if (typeof currentPage !== 'undefined' && !isEditingField && !isSellerEditingForm && !hasOpenModal) {
        if (currentPage === 'home' && typeof renderHome === 'function') renderHome();
        else if (currentPage === 'stores' && typeof renderStoresPage === 'function') renderStoresPage();
        else if (currentPage === 'categories' && typeof renderCategoriesPage === 'function') renderCategoriesPage();
        else if (currentPage === 'category' && typeof selectCategory === 'function' && state && state.selectedCategory) selectCategory(state.selectedCategory);
        else if (currentPage === 'favorites' && typeof renderFavoritesPage === 'function') renderFavoritesPage();
        else if (currentPage === 'cart' && typeof renderCartPage === 'function') renderCartPage();
        else if (currentPage === 'account' && typeof renderAccountPage === 'function') renderAccountPage();
      }
      if (!silent && typeof showToast === 'function') showToast('تم تحديث البيانات تلقائياً');
    } catch (e) {
      // Keep quiet on automatic background sync
    } finally {
      isSyncingNow = false;
    }
  }

  window.runAutomaticCloudSync = runAutomaticCloudSync;

  window.addEventListener('load', () => {
    setTimeout(() => runAutomaticCloudSync(true), 250);
  });

  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => runAutomaticCloudSync(true), 150);
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      runAutomaticCloudSync(true);
    }
  });

  setInterval(() => {
    if (!document.hidden) {
      runAutomaticCloudSync(true);
    }
  }, 8000);
})();


(function enforcePermanentStoreDeleteAndApprovalV51() {
  const DELETED_KEY = 'mashrooi_deleted_store_ids_v1';
  function getDeletedStoreIds() {
    try {
      const arr = JSON.parse(localStorage.getItem(DELETED_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }
  function addDeletedStoreId(id) {
    if (!id) return;
    const set = new Set(getDeletedStoreIds());
    set.add(id);
    localStorage.setItem(DELETED_KEY, JSON.stringify(Array.from(set)));
  }

  window.deleteStorePermanently = async function(storeId) {
    if (!storeId) return;
    addDeletedStoreId(storeId);
    if (typeof state !== 'undefined' && state) {
      if (Array.isArray(state.stores)) {
        state.stores = state.stores.filter(s => s && s.id !== storeId);
      }
      if (Array.isArray(state.products)) {
        state.products = state.products.filter(p => p && p.storeId !== storeId);
      }
      if (Array.isArray(state.orders)) {
        state.orders = state.orders.filter(o => o && o.storeId !== storeId);
      }
      if (Array.isArray(state.sellerAccounts)) {
        state.sellerAccounts = state.sellerAccounts.filter(a => a && a.storeId !== storeId);
      }
      if (typeof saveState === 'function') saveState();
    }
    try {
      if (typeof supabaseClient !== 'undefined' && supabaseClient) {
        await supabaseClient.from('seller_accounts').update({ store_id: null }).eq('store_id', storeId);
        await supabaseClient.from('store_coupons').delete().eq('store_id', storeId);
        await supabaseClient.from('customer_invoices').delete().eq('store_id', storeId);
        await supabaseClient.from('marketplace_invoices').delete().eq('store_id', storeId);
        await supabaseClient.from('orders').delete().eq('store_id', storeId);
        await supabaseClient.from('products').delete().eq('store_id', storeId);
        await supabaseClient.from('stores').delete().eq('id', storeId);
      }
    } catch (e) {
      console.warn('Permanent delete sync note:', e && e.message ? e.message : e);
    }
    if (typeof showToast === 'function') showToast('تم حذف المشروع وبياناته نهائياً');
    if (typeof renderAccountPage === 'function') renderAccountPage();
    if (typeof renderHome === 'function') renderHome();
  };

  window.deleteStore = window.deleteStorePermanently;

  if (typeof window.loadStoresFromSupabase === 'function') {
    const prevLoadStores = window.loadStoresFromSupabase;
    window.loadStoresFromSupabase = async function(...args) {
      const res = await prevLoadStores.apply(this, args);
      const deleted = new Set(getDeletedStoreIds());
      if (deleted.size > 0 && typeof state !== 'undefined' && state && Array.isArray(state.stores)) {
        const before = state.stores.length;
        state.stores = state.stores.filter(s => s && !deleted.has(s.id));
        if (state.stores.length !== before && typeof saveState === 'function') saveState();
      }
      return res;
    };
  }
})();


window.adminConfirmDeleteStore = async function(storeId) {
  if (!storeId) return;
  const st = (typeof state !== 'undefined' && state && Array.isArray(state.stores))
    ? state.stores.find(x => x && x.id === storeId)
    : null;
  const storeName = (st && st.name) ? st.name : 'هذا المتجر';
  if (typeof window.confirm === 'function') {
    const ok = window.confirm('هل أنت متأكد من حذف "' + storeName + '" نهائياً؟ سيتم حذف المتجر وجميع منتجاته وطلباته المرتبطة من التطبيق وقاعدة البيانات.');
    if (!ok) return;
  }
  if (typeof window.deleteStorePermanently === 'function') {
    await window.deleteStorePermanently(storeId);
  } else if (typeof window.deleteStore === 'function') {
    await window.deleteStore(storeId);
  }
};


(function preserveSellerPublishDraftGuard() {
  const DRAFT_KEY = 'mashrooi_seller_publish_draft_v1';
  const FIELD_IDS = ['pubTitle', 'pubPrice', 'pubStock', 'pubImg', 'pubDesc'];

  function saveDraftFromDom() {
    try {
      const titleEl = document.getElementById('pubTitle');
      if (!titleEl) return;
      const draft = {};
      FIELD_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (el) draft[id] = el.value;
      });
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch (e) {}
  }

  function restoreDraftToDom() {
    try {
      const titleEl = document.getElementById('pubTitle');
      if (!titleEl) return;
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw);
      if (!draft || typeof draft !== 'object') return;
      FIELD_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (el && draft[id] !== undefined && draft[id] !== '' && !el.value) {
          el.value = draft[id];
        }
      });
    } catch (e) {}
  }

  window.clearSellerPublishDraft = function() {
    try { sessionStorage.removeItem(DRAFT_KEY); } catch (e) {}
  };

  document.addEventListener('input', ev => {
    if (ev.target && FIELD_IDS.includes(ev.target.id)) {
      saveDraftFromDom();
    }
  });

  if (typeof window.renderAccountPage === 'function') {
    const _prevRenderAcc = window.renderAccountPage;
    window.renderAccountPage = function() {
      saveDraftFromDom();
      const res = _prevRenderAcc.apply(this, arguments);
      restoreDraftToDom();
      return res;
    };
  }
})();


(function enforceStrictRoleSeparationV57() {
  function applyStrictRoleVisibility() {
    if (typeof state === 'undefined' || !state) return;
    const role = state.role || 'customer';

    document.querySelectorAll('[data-role-only]').forEach(el => {
      const allowed = (el.getAttribute('data-role-only') || '').split(',').map(s => s.trim()).filter(Boolean);
      const visible = allowed.includes(role);
      el.style.display = visible ? '' : 'none';
    });

    const accNavLabel = document.querySelector('.bottom-nav .nav-item[data-nav="account"] small');
    if (accNavLabel) {
      if (role === 'seller') accNavLabel.textContent = 'إدارة مشروعي';
      else if (role === 'admin') accNavLabel.textContent = 'لوحة الإدارة';
      else accNavLabel.textContent = 'حسابي';
    }
  }

  window.applyStrictRoleVisibility = applyStrictRoleVisibility;

  // Hook into syncEntryVisibility, updateBadges, completeLoginAndEnter, renderAccountPage, openSidebar
  ['syncEntryVisibility', 'updateBadges', 'renderAccountPage', 'openSidebar'].forEach(fnName => {
    const orig = typeof window[fnName] === 'function' ? window[fnName] : null;
    if (!orig) return;
    window[fnName] = function() {
      const res = orig.apply(this, arguments);
      applyStrictRoleVisibility();
      return res;
    };
  });

  // Prevent non-sellers from opening seller product manager
  const origProdMgr = typeof window.openProductManagerDirect === 'function' ? window.openProductManagerDirect : null;
  if (origProdMgr) {
    window.openProductManagerDirect = function() {
      if (state && state.role !== 'seller') {
        if (typeof showToast === 'function') showToast('هذه الإدارة خاصة بحسابات أصحاب المشاريع فقط');
        return;
      }
      state.sellerTab = 'products';
      if (typeof navigateTo === 'function') navigateTo('account');
    };
  }

  // Prevent submitStoreRegistration from hijacking role if admin is logged in, and ensure seller stays seller
  const origSubmitStoreReg = typeof window.submitStoreRegistration === 'function' ? window.submitStoreRegistration : null;
  if (origSubmitStoreReg) {
    window.submitStoreRegistration = function() {
      if (state && state.role === 'admin') {
        if (typeof showToast === 'function') showToast('أنت مسجّل كإدارة حالياً؛ سجّل الدخول كصاحب مشروع لإنشاء متجر');
        return;
      }
      return origSubmitStoreReg.apply(this, arguments);
    };
  }

  // Ensure completeLoginAndEnter locks the role and routes each role to its exact dashboard
  const origCompleteLogin = typeof window.completeLoginAndEnter === 'function' ? window.completeLoginAndEnter : null;
  if (origCompleteLogin) {
    window.completeLoginAndEnter = function(role, displayName, targetPage) {
      const resolvedTarget = (role === 'seller' || role === 'admin') ? 'account' : (targetPage || 'home');
      const res = origCompleteLogin.call(this, role, displayName, resolvedTarget);
      applyStrictRoleVisibility();
      return res;
    };
  }

  // Run immediately
  applyStrictRoleVisibility();
  document.addEventListener('DOMContentLoaded', applyStrictRoleVisibility);
})();


(function enableFullSupabaseRealtimeAndStorageSyncV58() {
  const DELETED_PRODUCTS_KEY = 'mashrooi_deleted_product_ids_v1';
  const DELETED_STORES_KEY = 'mashrooi_deleted_store_ids_v1';

  function readIdSet(key) {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function addDeletedId(key, id) {
    if (!id) return;
    const set = readIdSet(key);
    set.add(id);
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  function filterDeletedEntities() {
    if (typeof state === 'undefined' || !state) return;
    const delStores = readIdSet(DELETED_STORES_KEY);
    const delProds = readIdSet(DELETED_PRODUCTS_KEY);
    if (delStores.size > 0 && Array.isArray(state.stores)) {
      state.stores = state.stores.filter(s => s && !delStores.has(s.id));
    }
    if (delProds.size > 0 && Array.isArray(state.products)) {
      state.products = state.products.filter(p => p && !delProds.has(p.id) && !delStores.has(p.storeId));
    }
  }

  function isUserCurrentlyEditing() {
    const activeEl = document.activeElement;
    const typing = !!(activeEl && (
      activeEl.tagName === 'INPUT' ||
      activeEl.tagName === 'TEXTAREA' ||
      activeEl.tagName === 'SELECT' ||
      activeEl.isContentEditable
    ));
    const inSellerForm = (
      typeof currentPage !== 'undefined' &&
      currentPage === 'account' &&
      typeof state !== 'undefined' && state &&
      state.role === 'seller' &&
      (state.sellerTab === 'publish' || state.sellerTab === 'profile')
    );
    const modalOpen = !!document.querySelector('#modalOverlay:not(.hidden)');
    return typing || inSellerForm || modalOpen;
  }

  function refreshActiveViewSafely() {
    filterDeletedEntities();
    if (typeof saveState === 'function') saveState();
    if (typeof updateBadges === 'function') updateBadges();
    if (isUserCurrentlyEditing()) return;
    if (typeof currentPage === 'undefined') return;
    if (currentPage === 'home' && typeof renderHome === 'function') renderHome();
    else if (currentPage === 'stores' && typeof renderStoresPage === 'function') renderStoresPage();
    else if (currentPage === 'categories' && typeof renderCategoriesPage === 'function') renderCategoriesPage();
    else if (currentPage === 'category' && typeof selectCategory === 'function' && state && state.selectedCategory) {
      selectCategory(state.selectedCategory);
    } else if (currentPage === 'favorites' && typeof renderFavoritesPage === 'function') renderFavoritesPage();
    else if (currentPage === 'cart' && typeof renderCartPage === 'function') renderCartPage();
    else if (currentPage === 'account' && typeof renderAccountPage === 'function') renderAccountPage();
  }

  // Ensure product deletion deletes from Supabase and persists deletion locally
  ['deleteProduct', 'adminDeleteProduct'].forEach(fnName => {
    const orig = typeof window[fnName] === 'function' ? window[fnName] : null;
    window[fnName] = async function(prodId) {
      if (!prodId) return;
      addDeletedId(DELETED_PRODUCTS_KEY, prodId);
      if (typeof state !== 'undefined' && state && Array.isArray(state.products)) {
        state.products = state.products.filter(p => p && p.id !== prodId);
      }
      if (typeof saveState === 'function') saveState();
      try {
        if (typeof supabaseClient !== 'undefined' && supabaseClient) {
          await supabaseClient.from('products').delete().eq('id', prodId);
        }
      } catch (e) {}
      if (typeof showToast === 'function') showToast('تم حذف المنتج ومزامنة الحذف ✅');
      if (!isUserCurrentlyEditing() && typeof renderAccountPage === 'function') {
        renderAccountPage();
      }
    };
  });

  // Also ensure deleteStorePermanently records deletion in DELETED_STORES_KEY and cleans Supabase
  const origDelStore = typeof window.deleteStorePermanently === 'function' ? window.deleteStorePermanently : null;
  if (origDelStore) {
    window.deleteStorePermanently = async function(storeId) {
      addDeletedId(DELETED_STORES_KEY, storeId);
      return await origDelStore.apply(this, arguments);
    };
  }

  // Pull latest cloud rows for stores & products (including deletes)
  window.pullFullCloudSnapshotV58 = async function() {
    if (typeof supabaseClient === 'undefined' || !supabaseClient || typeof state === 'undefined' || !state) return;
    try {
      const delStores = readIdSet(DELETED_STORES_KEY);
      const delProds = readIdSet(DELETED_PRODUCTS_KEY);

      const [{ data: storesData }, { data: prodsData }] = await Promise.all([
        supabaseClient.from('stores').select('*'),
        supabaseClient.from('products').select('*')
      ]);

      if (Array.isArray(storesData)) {
        if (!Array.isArray(state.stores)) state.stores = [];
        const cloudStoreIds = new Set(storesData.map(r => r.id));
        storesData.forEach(row => {
          if (!row || !row.id || delStores.has(row.id)) return;
          if (typeof window.applyCloudStoreRowV59 === 'function') {
            window.applyCloudStoreRowV59(row);
          }
        });
        // Remove locally cached non-default stores that were deleted from Supabase
        state.stores = state.stores.filter(s => {
          if (!s) return false;
          if (delStores.has(s.id)) return false;
          const isSeed = /^s(1|2|3|4|5|6|7|8|9|10)$/.test(String(s.id));
          if (!isSeed && !cloudStoreIds.has(s.id)) return false;
          return true;
        });
      }

      if (Array.isArray(prodsData)) {
        if (!Array.isArray(state.products)) state.products = [];
        const cloudProdIds = new Set(prodsData.map(r => r.id));
        prodsData.forEach(row => {
          if (!row || !row.id || delProds.has(row.id) || delStores.has(row.store_id)) return;
          const idx = state.products.findIndex(p => p && p.id === row.id);
          const mapped = {
            id: row.id,
            storeId: row.store_id,
            name: row.name || 'منتج',
            category: row.category || 'local',
            price: Number(row.price) || 0,
            oldPrice: row.old_price ? Number(row.old_price) : null,
            stock: Number(row.stock) || 0,
            preorder: Boolean(row.preorder),
            prepTime: row.prep_time || 'جاهز للتسليم',
            options: row.options ? String(row.options).split(' | ').filter(Boolean) : ['قياسي'],
            image: row.image || './assets/cat-other.png',
            img: row.image || './assets/cat-other.png',
            description: row.description || '',
            trending: Boolean(row.trending),
            hidden: Boolean(row.hidden)
          };
          if (idx >= 0) {
            state.products[idx] = Object.assign({}, state.products[idx], mapped);
          } else {
            state.products.unshift(mapped);
          }
        });
        // Remove locally cached non-seed products deleted in Supabase
        state.products = state.products.filter(p => {
          if (!p) return false;
          if (delProds.has(p.id) || delStores.has(p.storeId)) return false;
          const isSeed = /^p(1|2|3|4|5|6|7|8|9|10|11|12)$/.test(String(p.id));
          if (!isSeed && !cloudProdIds.has(p.id)) return false;
          return true;
        });
      }

      filterDeletedEntities();
      refreshActiveViewSafely();
    } catch (e) {}
  };

  // Subscribe to Supabase Realtime Postgres Changes for instant cross-device updates
  function subscribeRealtimeChannels() {
    if (typeof supabaseClient === 'undefined' || !supabaseClient || typeof supabaseClient.channel !== 'function') return;
    try {
      const channel = supabaseClient.channel('mashrooi-realtime-all-v58');
      ['stores', 'products', 'orders', 'seller_accounts'].forEach(tableName => {
        channel.on(
          'postgres_changes',
          { event: '*', schema: 'public', table: tableName },
          payload => {
            if (tableName === 'stores' && payload.eventType === 'DELETE' && payload.old && payload.old.id) {
              addDeletedId(DELETED_STORES_KEY, payload.old.id);
              if (state && Array.isArray(state.stores)) {
                state.stores = state.stores.filter(s => s && s.id !== payload.old.id);
              }
            }
            if (tableName === 'products' && payload.eventType === 'DELETE' && payload.old && payload.old.id) {
              addDeletedId(DELETED_PRODUCTS_KEY, payload.old.id);
              if (state && Array.isArray(state.products)) {
                state.products = state.products.filter(p => p && p.id !== payload.old.id);
              }
            }
            if (typeof loadSellerAccountsFromSupabase === 'function') {
              loadSellerAccountsFromSupabase().catch(() => {});
            }
            if (tableName === 'orders' && typeof loadOrdersFromSupabase === 'function') {
              loadOrdersFromSupabase().then(() => refreshActiveViewSafely()).catch(() => {});
            } else {
              window.pullFullCloudSnapshotV58();
            }
          }
        );
      });
      channel.subscribe();
    } catch (e) {}
  }

  // Run initial full cloud pull + subscribe Realtime
  setTimeout(() => {
    window.pullFullCloudSnapshotV58();
    subscribeRealtimeChannels();
  }, 300);

  // Also hook into runAutomaticCloudSync so it pulls full snapshot including deletes
  const origAutoSync = typeof window.runAutomaticCloudSync === 'function' ? window.runAutomaticCloudSync : null;
  if (origAutoSync) {
    window.runAutomaticCloudSync = async function(silent = true) {
      await origAutoSync.call(this, silent);
      await window.pullFullCloudSnapshotV58();
    };
  }
})();


(function upgradeStoreProfileSupabaseSyncV59() {
  window.syncStoreToSupabase = async function(store) {
    if (typeof supabaseClient === 'undefined' || !supabaseClient || !store) return;
    const v = store.verification || {};
    const feeVal = (store.deliveryFee !== null && store.deliveryFee !== undefined && String(store.deliveryFee).trim() !== '' && Number(store.deliveryFee) > 0)
      ? Number(store.deliveryFee)
      : null;
    const payload = {
      id: store.id,
      name: store.name || '',
      handle: store.handle || '',
      description: store.description || '',
      gov: store.gov || '',
      city: store.city || '',
      whatsapp: store.whatsapp || '',
      category: store.category || 'local',
      avatar_url: store.avatarUrl || store.cover || '',
      delivery_fee: feeVal,
      delivery_note: store.deliveryNote || '',
      approved: Boolean(store.approved),
      verified: Boolean(v.verified),
      plan_id: v.planId || null,
      expires_at: v.expiresAt || null,
      updated_at: new Date().toISOString()
    };
    const { error } = await supabaseClient.from('stores').upsert(payload, { onConflict: 'id' });
    if (error) {
      console.warn('Supabase store sync note:', error.message);
    }
  };

  function applyCloudStoreRowV59(row) {
    if (!row || !row.id || typeof state === 'undefined' || !state) return;
    if (!Array.isArray(state.stores)) state.stores = [];
    const verObj = row.verified
      ? {
          verified: true,
          planId: row.plan_id || 'monthly',
          planLabel: row.plan_id === 'lifetime' ? 'توثيق مدى الحياة' : 'توثيق شهر',
          expiresAt: row.expires_at || null
        }
      : { verified: false };

    const existing = state.stores.find(s => s && s.id === row.id);
    if (existing) {
      if (row.name !== undefined && row.name !== null && String(row.name).trim() !== '') existing.name = row.name;
      if (row.handle !== undefined && row.handle !== null) existing.handle = row.handle;
      if (row.description !== undefined && row.description !== null) existing.description = row.description;
      if (row.gov !== undefined && row.gov !== null && String(row.gov).trim() !== '') existing.gov = row.gov;
      if (row.city !== undefined && row.city !== null) existing.city = row.city;
      if (row.whatsapp !== undefined && row.whatsapp !== null && String(row.whatsapp).trim() !== '') existing.whatsapp = row.whatsapp;
      if (row.category !== undefined && row.category !== null && String(row.category).trim() !== '') existing.category = row.category;
      if (row.delivery_fee !== undefined) existing.deliveryFee = (row.delivery_fee === null || row.delivery_fee === '') ? null : Number(row.delivery_fee);
      if (row.delivery_note !== undefined && row.delivery_note !== null) existing.deliveryNote = row.delivery_note;
      if (row.avatar_url && String(row.avatar_url).trim() !== '') {
        existing.avatarUrl = row.avatar_url;
        existing.cover = row.avatar_url;
      }
      if (!existing.manualApprovalOverride && typeof row.approved === 'boolean') {
        existing.approved = row.approved;
      }
      existing.verification = verObj;
    } else {
      const av = (row.avatar_url && String(row.avatar_url).trim() !== '')
        ? row.avatar_url
        : 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80';
      state.stores.unshift({
        id: row.id,
        slug: row.id,
        name: row.name || 'متجر',
        handle: row.handle || '',
        icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" />',
        avatarUrl: av,
        cover: av,
        promoTitle: `أهلاً بكم في متجر ${row.name || ''} على منصة مشروعي`,
        promoBadge: 'متجر معتمد',
        description: row.description || `مشروع محلي في ${row.gov || 'صنعاء'}`,
        gov: row.gov || 'صنعاء',
        city: row.city || 'المركز',
        whatsapp: row.whatsapp || '967781604308',
        category: row.category || 'local',
        deliveryFee: (row.delivery_fee === null || row.delivery_fee === undefined || row.delivery_fee === '') ? null : Number(row.delivery_fee),
        deliveryNote: row.delivery_note || '',
        approved: typeof row.approved === 'boolean' ? row.approved : true,
        paused: false,
        featured: false,
        womenLed: true,
        rating: 5.0,
        visitors: 1,
        verification: verObj
      });
    }
  }

  window.loadStoresFromSupabase = async function() {
    if (typeof supabaseClient === 'undefined' || !supabaseClient) return;
    const { data, error } = await supabaseClient.from('stores').select('*');
    if (error || !Array.isArray(data) || data.length === 0) return;
    data.forEach(applyCloudStoreRowV59);
    if (typeof saveState === 'function') saveState();
  };

  window.applyCloudStoreRowV59 = applyCloudStoreRowV59;
})();


(function enforceMediaFallbacksAndExactProfileFieldsV60() {
  const DEFAULT_FALLBACK_IMG = './assets/cat-other.png';

  // Auto-fallback on any broken <img> across the app
  document.addEventListener('error', function(ev) {
    const target = ev.target;
    if (target && target.tagName === 'IMG') {
      if (!target.dataset.fallbackApplied) {
        target.dataset.fallbackApplied = '1';
        target.src = DEFAULT_FALLBACK_IMG;
      }
    }
  }, true);

  // Ensure product objects always have valid image/img fallback
  const origSyncProd = typeof window.syncProductToSupabase === 'function' ? window.syncProductToSupabase : null;
  if (origSyncProd) {
    window.syncProductToSupabase = async function(product) {
      if (product && (!product.image || !String(product.image).trim())) {
        product.image = DEFAULT_FALLBACK_IMG;
        product.img = DEFAULT_FALLBACK_IMG;
      }
      return await origSyncProd.apply(this, arguments);
    };
  }

  // Ensure store profile fields (description, deliveryNote, deliveryFee, avatarUrl, gov, city, handle, name) sync faithfully
  const origApplyRow = typeof window.applyCloudStoreRowV59 === 'function' ? window.applyCloudStoreRowV59 : null;
  if (origApplyRow) {
    window.applyCloudStoreRowV59 = function(row) {
      origApplyRow(row);
      if (!row || !row.id || typeof state === 'undefined' || !state || !Array.isArray(state.stores)) return;
      const st = state.stores.find(s => s && s.id === row.id);
      if (!st) return;
      if (typeof row.description === 'string') {
        st.description = row.description;
      }
      if (typeof row.delivery_note === 'string') {
        st.deliveryNote = row.delivery_note;
      }
      if (row.delivery_fee !== undefined && row.delivery_fee !== null && String(row.delivery_fee).trim() !== '') {
        st.deliveryFee = Number(row.delivery_fee);
      }
      if (!st.avatarUrl || !String(st.avatarUrl).trim()) {
        st.avatarUrl = (row.avatar_url && String(row.avatar_url).trim()) ? row.avatar_url : DEFAULT_FALLBACK_IMG;
      }
      if (!st.cover || !String(st.cover).trim()) {
        st.cover = st.avatarUrl || DEFAULT_FALLBACK_IMG;
      }
    };
  }
})();


(function completeStoreProfileAndMediaSyncV61() {
  const DEFAULT_IMG = './assets/cat-other.png';

  function compressImageToDataUrl(file, maxDim = 480, quality = 0.80) {
    return new Promise(resolve => {
      if (!file) return resolve('');
      const reader = new FileReader();
      reader.onload = function(ev) {
        const rawUrl = ev.target && ev.target.result ? String(ev.target.result) : '';
        if (!rawUrl) return resolve('');
        const img = new Image();
        img.onload = function() {
          try {
            let w = img.width || maxDim;
            let h = img.height || maxDim;
            if (w > maxDim || h > maxDim) {
              if (w >= h) {
                h = Math.round((h * maxDim) / w);
                w = maxDim;
              } else {
                w = Math.round((w * maxDim) / h);
                h = maxDim;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const compressed = canvas.toDataURL('image/jpeg', quality);
            resolve(compressed || rawUrl);
          } catch (e) {
            resolve(rawUrl);
          }
        };
        img.onerror = function() {
          resolve(rawUrl);
        };
        img.src = rawUrl;
      };
      reader.onerror = function() {
        resolve('');
      };
      reader.readAsDataURL(file);
    });
  }

  // Override handleImageFileUpload & resolveImageInput so image selection ALWAYS succeeds (Storage URL or compressed Data URL)
  window.handleImageFileUpload = async function(fileInput, targetInputId, folder = 'general') {
    const file = fileInput && fileInput.files && fileInput.files[0];
    if (!file) return;
    if (typeof showToast === 'function') showToast('جاري تجهيز وحفظ الصورة...');
    let finalUrl = '';
    try {
      if (typeof uploadImageToSupabaseStorage === 'function') {
        finalUrl = await uploadImageToSupabaseStorage(file, folder);
      }
    } catch (e) {
      finalUrl = '';
    }
    if (!finalUrl) {
      finalUrl = await compressImageToDataUrl(file, 480, 0.80);
    }
    const targetEl = document.getElementById(targetInputId);
    if (targetEl && finalUrl) {
      targetEl.value = finalUrl;
    }
    if (typeof showToast === 'function') {
      showToast(finalUrl ? 'تم تجهيز الصورة بنجاح ✅ اضغط حفظ لتثبيتها' : 'تعذر قراءة الصورة');
    }
  };

  window.resolveImageInput = async function(urlInputId, fileInputId, folder = 'general') {
    const urlEl = document.getElementById(urlInputId);
    const fileEl = document.getElementById(fileInputId);
    const file = fileEl && fileEl.files && fileEl.files[0];
    const currentVal = (urlEl && urlEl.value ? urlEl.value : '').trim();
    if (file) {
      let uploaded = '';
      try {
        if (typeof uploadImageToSupabaseStorage === 'function') {
          uploaded = await uploadImageToSupabaseStorage(file, folder);
        }
      } catch (e) {
        uploaded = '';
      }
      if (!uploaded) {
        uploaded = await compressImageToDataUrl(file, 480, 0.80);
      }
      if (uploaded) {
        if (urlEl) urlEl.value = uploaded;
        return uploaded;
      }
    }
    return currentVal;
  };

  // Override saveStoreProfile so ALL profile fields + image are saved locally & synced to Supabase immediately
  window.saveStoreProfile = async function(storeId) {
    if (typeof state === 'undefined' || !state || !Array.isArray(state.stores)) return;
    const s = state.stores.find(x => x && x.id === storeId);
    if (!s) return;

    const newName = document.getElementById('editStoreName')?.value.trim();
    if (newName) s.name = newName;

    const newHandle = document.getElementById('editStoreHandle')?.value.trim();
    if (newHandle !== undefined) s.handle = newHandle;

    const newGov = document.getElementById('editStoreGov')?.value.trim();
    const newCity = document.getElementById('editStoreCity')?.value.trim();
    if (newGov) s.gov = newGov;
    if (newCity !== undefined) s.city = newCity;

    const newDesc = document.getElementById('editStoreDesc')?.value.trim();
    if (newDesc !== undefined) {
      s.description = newDesc;
      if (newDesc) s.promoTitle = newDesc;
    }

    const feeRaw = document.getElementById('editStoreDeliveryFee')?.value;
    const noteRaw = document.getElementById('editStoreDeliveryNote')?.value.trim();
    s.deliveryFee = (feeRaw !== undefined && String(feeRaw).trim() !== '' && Number(feeRaw) > 0) ? Number(feeRaw) : null;
    s.deliveryNote = noteRaw || '';

    const av = await window.resolveImageInput('editStoreAvatar', 'editStoreAvatarFile', 'stores');
    if (av) {
      s.avatarUrl = av;
      s.cover = av;
    }

    if (typeof saveState === 'function') saveState();
    if (typeof syncStoreToSupabase === 'function') {
      await syncStoreToSupabase(s);
    }
    if (typeof showToast === 'function') {
      showToast('تم حفظ البروفايل والوصف والتوصيل ومزامنتها لجميع المستخدمين ✅');
    }
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  // Ensure cloud store sync updates promoTitle & cover too so Home screen cards always reflect the latest profile
  const prevApplyRow = typeof window.applyCloudStoreRowV59 === 'function' ? window.applyCloudStoreRowV59 : null;
  if (prevApplyRow) {
    window.applyCloudStoreRowV59 = function(row) {
      prevApplyRow(row);
      if (!row || !row.id || typeof state === 'undefined' || !state || !Array.isArray(state.stores)) return;
      const st = state.stores.find(s => s && s.id === row.id);
      if (!st) return;
      if (typeof row.description === 'string' && row.description.trim() !== '') {
        st.description = row.description;
        st.promoTitle = row.description;
      }
      if (row.avatar_url && String(row.avatar_url).trim() !== '') {
        st.avatarUrl = row.avatar_url;
        st.cover = row.avatar_url;
      }
      if (typeof row.delivery_note === 'string') {
        st.deliveryNote = row.delivery_note;
      }
      if (row.delivery_fee !== undefined && row.delivery_fee !== null && String(row.delivery_fee).trim() !== '') {
        st.deliveryFee = Number(row.delivery_fee);
      }
    };
  }
})();


(function addQrCustomerLoginAndCollagePolishesV63() {
  window.openQrLoginModal = function() {
    const overlay = document.getElementById('modalOverlay');
    const pwaModal = document.getElementById('pwaModal');
    if (!overlay || !pwaModal) {
      const nameInput = document.getElementById('custLoginName');
      if (nameInput && !nameInput.value.trim()) nameInput.value = 'عميل QR';
      if (typeof submitCustomerLogin === 'function') submitCustomerLogin();
      return;
    }
    pwaModal.innerHTML = `
      <h3 style="margin-bottom:6px;text-align:center;">📷 الدخول عبر رمز QR</h3>
      <p style="font-size:12px;color:var(--text-muted);text-align:center;margin-bottom:12px;">
        أدخل اسم العميل أو اضغط دخول سريع عبر رمز QR لفتح واجهة العميل فوراً.
      </p>
      <div style="display:flex;justify-content:center;margin-bottom:14px;">
        <div style="width:120px;height:120px;border-radius:16px;background:#EBF5EF;border:2px dashed #2E6F4E;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#1E4E36;font-weight:800;font-size:13px;gap:4px;">
          <span style="font-size:32px;">▦</span>
          <span>MASHROOI QR</span>
        </div>
      </div>
      <div class="form-group">
        <label>اسم العميل (اختياري)</label>
        <input id="qrCustomerNameInput" class="form-control" placeholder="مثال: سارة أو عميل مشروعي" />
      </div>
      <div class="card-actions">
        <button type="button" class="btn btn-primary" onclick="confirmQrCustomerLogin()">تأكيد الدخول عبر QR</button>
        <button type="button" class="btn btn-outline" onclick="hideModals()">إلغاء</button>
      </div>
    `;
    if (typeof showModal === 'function') showModal('pwaModal');
  };

  window.confirmQrCustomerLogin = function() {
    const qrName = (document.getElementById('qrCustomerNameInput')?.value || '').trim() || 'عميل QR';
    const custInput = document.getElementById('custLoginName');
    if (custInput) custInput.value = qrName;
    if (typeof hideModals === 'function') hideModals();
    if (typeof submitCustomerLogin === 'function') submitCustomerLogin();
  };
})();


(function initWelcomeOnboardingSlidesV64() {
  const ONBOARDING_SEEN_KEY = 'mashrooi_welcome_seen_v64';
  let currentWelcomeIdx = 0;
  let welcomeTimer = null;

  function renderWelcomeSlide(idx) {
    const screen = document.getElementById('welcomeOnboardingScreen');
    const slides = document.querySelectorAll('#welcomeSlidesViewport .welcome-slide');
    const dots = document.querySelectorAll('#welcomeDots .welcome-dot');
    const nextBtn = document.getElementById('welcomeNextBtn');
    if (!slides.length) return;
    currentWelcomeIdx = ((idx % slides.length) + slides.length) % slides.length;
    if (screen) {
      screen.classList.toggle('slide-0-mode', currentWelcomeIdx === 0);
    }
    slides.forEach((s, i) => s.classList.toggle('active', i === currentWelcomeIdx));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentWelcomeIdx));
    if (nextBtn) {
      nextBtn.textContent = currentWelcomeIdx === slides.length - 1 ? 'ابدأ الآن ←' : 'التالي';
    }
  }

  function startWelcomeAutoPlay() {
    stopWelcomeAutoPlay();
    welcomeTimer = setInterval(() => {
      const screen = document.getElementById('welcomeOnboardingScreen');
      if (!screen || screen.classList.contains('hidden')) {
        stopWelcomeAutoPlay();
        return;
      }
      renderWelcomeSlide(currentWelcomeIdx + 1);
    }, 3600);
  }

  function stopWelcomeAutoPlay() {
    if (welcomeTimer) {
      clearInterval(welcomeTimer);
      welcomeTimer = null;
    }
  }

  window.goToWelcomeSlide = function(idx) {
    renderWelcomeSlide(idx);
    startWelcomeAutoPlay();
  };

  window.nextWelcomeSlide = function() {
    window.finishWelcomeOnboarding();
  };

  window.finishWelcomeOnboarding = function() {
    stopWelcomeAutoPlay();
    try {
      sessionStorage.setItem(ONBOARDING_SEEN_KEY, '1');
    } catch (e) {}
    const screen = document.getElementById('welcomeOnboardingScreen');
    if (screen) screen.classList.add('hidden');
  };

  window.openWelcomeOnboarding = function() {
    const screen = document.getElementById('welcomeOnboardingScreen');
    if (!screen) return;
    screen.classList.remove('hidden');
    renderWelcomeSlide(0);
    startWelcomeAutoPlay();
  };

  function setupWelcomeOnBoot() {
    const screen = document.getElementById('welcomeOnboardingScreen');
    if (!screen) return;
    const isAlreadyLoggedIn = (typeof state !== 'undefined' && state && state.loggedIn);
    let seenThisSession = false;
    try {
      seenThisSession = sessionStorage.getItem(ONBOARDING_SEEN_KEY) === '1';
    } catch (e) {}

    if (!isAlreadyLoggedIn && !seenThisSession) {
      screen.classList.remove('hidden');
      renderWelcomeSlide(0);
      startWelcomeAutoPlay();

      // Touch swipe support on mobile
      let touchStartX = 0;
      screen.addEventListener('touchstart', e => {
        if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
      }, { passive: true });
      screen.addEventListener('touchend', e => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          // RTL: swipe right -> next, swipe left -> prev
          if (dx > 0) renderWelcomeSlide(currentWelcomeIdx + 1);
          else renderWelcomeSlide(currentWelcomeIdx - 1);
          startWelcomeAutoPlay();
        }
      }, { passive: true });
    } else {
      screen.classList.add('hidden');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupWelcomeOnBoot);
  } else {
    setupWelcomeOnBoot();
  }
})();


// === v81 Ultra-Fast Login, Instant Button Response & Error-Free Guard ===
(function initUltraFastAppResponseV81() {
  // Ensure selectLoginRole is always globally defined and instantaneous
  window.selectLoginRole = function(role) {
    window.selectedLoginRole = role;
    const roles = ['customer', 'seller', 'admin'];
    roles.forEach(r => {
      const choiceBtn = document.getElementById('roleChoice' + r.charAt(0).toUpperCase() + r.slice(1));
      const formBox = document.getElementById('loginForm' + r.charAt(0).toUpperCase() + r.slice(1));
      if (choiceBtn) choiceBtn.classList.toggle('active', r === role);
      if (formBox) formBox.classList.toggle('hidden', r !== role);
    });
    // Auto-focus primary input immediately for fast typing
    setTimeout(() => {
      if (role === 'customer') document.getElementById('custLoginName')?.focus();
      else if (role === 'seller') document.getElementById('sellerLoginName')?.focus();
      else if (role === 'admin') document.getElementById('adminLoginName')?.focus();
    }, 10);
  };

  // Safe, instantaneous login completion with background non-blocking sync
  const _prevCompleteLogin = typeof window.completeLoginAndEnter === 'function' ? window.completeLoginAndEnter : null;
  window.completeLoginAndEnter = function(role, displayName, targetPage = 'home') {
    try {
      const resolvedPage = (role === 'seller' || role === 'admin') ? 'account' : (targetPage || 'home');
      if (typeof state !== 'undefined' && state) {
        state.loggedIn = true;
        state.role = role;
        state.userName = displayName;
        if (typeof saveState === 'function') saveState();
      }
      const gate = document.getElementById('loginGateScreen');
      const app = document.getElementById('app');
      const welcome = document.getElementById('welcomeOnboardingScreen');
      if (welcome) welcome.classList.add('hidden');
      if (gate) gate.classList.add('hidden');
      if (app) app.classList.remove('hidden');

      if (typeof applyStrictRoleVisibility === 'function') applyStrictRoleVisibility();
      if (typeof updateBadges === 'function') updateBadges();
      if (typeof navigateTo === 'function') navigateTo(resolvedPage);
      if (typeof showToast === 'function') showToast(`أهلًا بك ${displayName} في تطبيق مشروعي`);

      // Non-blocking background cloud sync after user has already entered instantaneously
      setTimeout(() => {
        if (typeof window.runAutomaticCloudSync === 'function') {
          window.runAutomaticCloudSync(true).catch(() => {});
        }
      }, 60);
    } catch (err) {
      console.error('Fast login recovery:', err);
      if (_prevCompleteLogin) {
        try { _prevCompleteLogin(role, displayName, targetPage); } catch (e) {}
      }
    }
  };

  // Wrap submitCustomerLogin, submitSellerLogin, submitAdminLogin so they never fail silently
  window.submitCustomerLogin = function() {
    try {
      const input = document.getElementById('custLoginName');
      const name = (input && input.value ? input.value : '').trim();
      if (!name) {
        if (typeof showToast === 'function') showToast('يرجى إدخال اسم العميل أولًا');
        if (input) input.focus();
        return;
      }
      window.completeLoginAndEnter('customer', name, 'home');
    } catch (e) {
      if (typeof showToast === 'function') showToast('حدث خطأ بسيط، أعد المحاولة');
    }
  };

  window.submitAdminLogin = function() {
    try {
      const nameEl = document.getElementById('adminLoginName');
      const passEl = document.getElementById('adminLoginPass');
      const name = (nameEl && nameEl.value ? nameEl.value : '').trim();
      const pass = (passEl && passEl.value ? passEl.value : '').trim();
      if (!name) {
        if (typeof showToast === 'function') showToast('يرجى إدخال اسم الإدارة');
        if (nameEl) nameEl.focus();
        return;
      }
      const expectedPass = (typeof state !== 'undefined' && state && state.adminPassword) ? state.adminPassword : 'admin123';
      if (pass !== expectedPass) {
        if (typeof showToast === 'function') showToast('كلمة مرور لوحة الإدارة غير صحيحة');
        if (passEl) passEl.focus();
        return;
      }
      window.completeLoginAndEnter('admin', name, 'account');
    } catch (e) {
      if (typeof showToast === 'function') showToast('تعذر الدخول، تأكد من البيانات');
    }
  };

  // Make drawer & modal opening/closing instant without sluggishness
  window.toggleSidebar = function() {
    const drawer = document.getElementById('sideDrawer');
    const overlay = document.getElementById('sidebarOverlay');
    if (!drawer || !overlay) return;
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      drawer.classList.remove('open');
      overlay.classList.add('hidden');
    } else {
      if (typeof applyStrictRoleVisibility === 'function') applyStrictRoleVisibility();
      drawer.classList.add('open');
      overlay.classList.remove('hidden');
    }
  };
})();


// === v82 Instant Login + Immediate Auto-Sync on User Entry + Clean UI Text ===
(function initInstantLoginAndAutoSyncOnEntryV82() {
  // Wrap submitSellerLogin so it validates cleanly, logs in immediately, and syncs in background without blocking or errors
  const _origSellerLogin = typeof window.submitSellerLogin === 'function' ? window.submitSellerLogin : null;
  window.submitSellerLogin = function() {
    try {
      const nameEl = document.getElementById('sellerLoginName');
      const userEl = document.getElementById('sellerLoginUser');
      const emailEl = document.getElementById('sellerLoginEmail');
      const passEl = document.getElementById('sellerLoginPass');
      const recEl = document.getElementById('sellerLoginRecovery');
      const phoneEl = document.getElementById('sellerLoginPhone');

      const name = (nameEl?.value || '').trim();
      let username = (userEl?.value || '').trim();
      const email = (emailEl?.value || '').trim();
      const password = (passEl?.value || '').trim();
      const recoveryWord = (recEl?.value || '').trim();
      const phone = (phoneEl?.value || '').trim();

      if (!name || !username || !email || !password || !recoveryWord || !phone) {
        if (typeof showToast === 'function') {
          showToast('يرجى تعبئة الاسم، اليوزر، البريد الإلكتروني، كلمة المرور، كلمة الاسترجاع، ورقم الهاتف');
        }
        return;
      }
      if (!username.startsWith('@')) username = '@' + username;

      if (typeof state !== 'undefined' && state) {
        if (!Array.isArray(state.sellerAccounts)) state.sellerAccounts = [];
        if (!Array.isArray(state.stores)) state.stores = [];
        let acc = state.sellerAccounts.find(a => a && a.email && a.email.toLowerCase() === email.toLowerCase());
        if (!acc) {
          const storeId = 's' + Date.now();
          const newStore = {
            id: storeId,
            slug: 'store-' + Math.floor(100 + Math.random() * 900),
            name,
            handle: username,
            icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" />',
            avatarUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
            cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
            promoTitle: `أهلاً بكم في متجر ${name} على منصة مشروعي`,
            promoBadge: 'مشروع جديد',
            description: `حساب المتجر ${username}`,
            gov: 'صنعاء',
            city: 'المركز',
            whatsapp: phone,
            category: 'local',
            approved: true,
            paused: false,
            featured: false,
            womenLed: true,
            deliveryFee: null,
            deliveryNote: '',
            rating: 5.0,
            visitors: 0
          };
          state.stores.unshift(newStore);
          acc = { name, username, email, password, recoveryWord, phone, storeId };
          state.sellerAccounts.push(acc);
          if (typeof syncStoreToSupabase === 'function') Promise.resolve().then(() => syncStoreToSupabase(newStore)).catch(() => {});
        } else {
          acc.name = name;
          acc.username = username;
          acc.password = password;
          acc.recoveryWord = recoveryWord;
          acc.phone = phone;
          const st = state.stores.find(s => s && s.id === acc.storeId);
          if (st) {
            st.name = name;
            st.handle = username;
            if (phone) st.whatsapp = phone;
            if (typeof syncStoreToSupabase === 'function') Promise.resolve().then(() => syncStoreToSupabase(st)).catch(() => {});
          }
        }
        state.activeSellerStoreId = acc.storeId;
        state.sellerTab = 'profile';
        if (typeof syncSellerAccountToSupabase === 'function') Promise.resolve().then(() => syncSellerAccountToSupabase(acc)).catch(() => {});
      }

      window.completeLoginAndEnter('seller', name, 'account');
    } catch (err) {
      if (_origSellerLogin) {
        try { _origSellerLogin(); } catch (e) {}
      }
    }
  };

  // Trigger full silent sync immediately when user enters the app (both fresh login and returning logged-in session)
  const _prevComplete = typeof window.completeLoginAndEnter === 'function' ? window.completeLoginAndEnter : null;
  window.completeLoginAndEnter = function(role, displayName, targetPage = 'home') {
    if (_prevComplete) _prevComplete(role, displayName, targetPage);
    Promise.resolve().then(() => {
      if (typeof window.pullFullCloudSnapshotV58 === 'function') window.pullFullCloudSnapshotV58().catch(() => {});
      if (typeof window.runAutomaticCloudSync === 'function') window.runAutomaticCloudSync(true).catch(() => {});
    });
  };

  // Also sync immediately on app boot if user is already logged in
  if (typeof state !== 'undefined' && state && state.loggedIn) {
    setTimeout(() => {
      if (typeof window.pullFullCloudSnapshotV58 === 'function') window.pullFullCloudSnapshotV58().catch(() => {});
      if (typeof window.runAutomaticCloudSync === 'function') window.runAutomaticCloudSync(true).catch(() => {});
    }, 50);
  }
})();


// === v88 Mashrooi-Only Installed Icon & Direct Drawer Install ===
(function initMashrooiInstallV88() {
  let deferredInstallPrompt = null;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    window.__mashrooiInstallPrompt = e;
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    window.__mashrooiInstallPrompt = null;
    if (typeof showToast === 'function') {
      showToast('تم تثبيت تطبيق مشروعي بنجاح ✅');
    }
  });

  const _prevOpenPwa = typeof window.openPwaDirect === 'function' ? window.openPwaDirect : null;
  window.openPwaDirect = async function() {
    const promptEvt = deferredInstallPrompt || window.__mashrooiInstallPrompt;
    if (promptEvt && typeof promptEvt.prompt === 'function') {
      try {
        promptEvt.prompt();
        const choice = await promptEvt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          deferredInstallPrompt = null;
          window.__mashrooiInstallPrompt = null;
        }
        return;
      } catch (err) {}
    }
    if (typeof openModal === 'function') {
      openModal('pwaModal');
      const modalEl = document.getElementById('pwaModal');
      if (modalEl) {
        modalEl.innerHTML = `
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
            <img src="./assets/icon-192.png?v=92.27" alt="مشروعي" style="width:44px;height:44px;border-radius:12px;object-fit:cover;border:1px solid rgba(46,111,78,0.18);" />
            <div>
              <h3 style="margin:0;font-size:16px;">تثبيت تطبيق مشروعي</h3>
              <span style="font-size:12px;color:var(--text-muted);">أيقونة التطبيق: مشروعي</span>
            </div>
          </div>
          <p style="font-size:13px;color:var(--text-muted);line-height:1.65;margin-bottom:12px;">
            من قائمة المتصفح اختر <strong>«الإضافة إلى الشاشة الرئيسية»</strong> أو <strong>«تثبيت التطبيق»</strong> ليظهر على جهازك بأيقونة <strong>مشروعي</strong>.
          </p>
          <button type="button" class="btn btn-primary" style="width:100%;" onclick="hideModals()">حسنًا</button>
        `;
      }
      return;
    }
    if (_prevOpenPwa) _prevOpenPwa();
  };
})();


// === v91 Direct Seller Project Management Entry & Instant Store Setup Inside Management ===
(function initDirectSellerManagementV91() {
  // Ensure `completeLoginAndEnter` always routes `seller` directly to `'account'` ("إدارة مشروعي")
  const _origCompleteLogin = typeof window.completeLoginAndEnter === 'function' ? window.completeLoginAndEnter : null;
  window.completeLoginAndEnter = function(role, displayName, targetPage = 'home') {
    const resolvedTarget = role === 'seller' ? 'account' : targetPage;
    if (typeof state !== 'undefined' && state && role === 'seller') {
      state.sellerTab = state.sellerTab || 'profile';
    }
    if (_origCompleteLogin) {
      _origCompleteLogin(role, displayName, resolvedTarget);
    }
  };

  // Helper to create & link a store directly inside "إدارة مشروعي" without leaving the page
  window.createStoreDirectlyInManagement = function() {
    try {
      if (typeof state === 'undefined' || !state) return;
      const nameInput = document.getElementById('inlineMgmtStoreName');
      const handleInput = document.getElementById('inlineMgmtStoreHandle');
      const govInput = document.getElementById('inlineMgmtStoreGov');
      const cityInput = document.getElementById('inlineMgmtStoreCity');
      const phoneInput = document.getElementById('inlineMgmtStorePhone');
      const descInput = document.getElementById('inlineMgmtStoreDesc');

      const storeName = ((nameInput && nameInput.value) || state.userName || 'مشروعي').trim();
      let handle = ((handleInput && handleInput.value) || '').trim();
      if (!handle) {
        const cleanSlug = storeName.replace(/[^\p{L}\p{N}_]+/gu, '_').replace(/^_+|_+$/g, '') || 'store';
        handle = '@' + cleanSlug;
      } else if (!handle.startsWith('@')) {
        handle = '@' + handle;
      }
      const gov = ((govInput && govInput.value) || 'صنعاء').trim();
      const city = ((cityInput && cityInput.value) || 'المركز').trim();
      const phone = ((phoneInput && phoneInput.value) || '').trim();
      const description = ((descInput && descInput.value) || `متجر ${storeName} على منصة مشروعي`).trim();

      if (!Array.isArray(state.stores)) state.stores = [];
      if (!Array.isArray(state.sellerAccounts)) state.sellerAccounts = [];

      const storeId = 's' + Date.now();
      const newStore = {
        id: storeId,
        slug: 'store-' + Math.floor(100 + Math.random() * 900),
        name: storeName,
        handle,
        icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" />',
        avatarUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
        cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
        promoTitle: `أهلاً بكم في متجر ${storeName} على منصة مشروعي`,
        promoBadge: 'مشروع جديد',
        description,
        gov,
        city,
        whatsapp: phone,
        category: 'local',
        approved: true,
        paused: false,
        featured: false,
        womenLed: true,
        deliveryFee: null,
        deliveryNote: '',
        rating: 5.0,
        visitors: 0
      };

      state.stores.unshift(newStore);
      state.activeSellerStoreId = storeId;
      state.sellerTab = 'profile';

      let acc = state.sellerAccounts.find(a => a && (a.name === state.userName || a.storeId === state.activeSellerStoreId));
      if (!acc) {
        acc = {
          name: state.userName || storeName,
          username: handle,
          email: '',
          password: '',
          recoveryWord: '',
          phone,
          storeId
        };
        state.sellerAccounts.push(acc);
      } else {
        acc.storeId = storeId;
        if (phone) acc.phone = phone;
      }

      if (typeof saveState === 'function') saveState();
      if (typeof syncStoreToSupabase === 'function') Promise.resolve().then(() => syncStoreToSupabase(newStore)).catch(() => {});
      if (typeof syncSellerAccountToSupabase === 'function') Promise.resolve().then(() => syncSellerAccountToSupabase(acc)).catch(() => {});
      if (typeof showToast === 'function') showToast('تم تفعيل إدارة مشروعك بنجاح ✅');
      if (typeof renderAccountPage === 'function') renderAccountPage();
    } catch (e) {}
  };

  // Wrap renderSellerDashboard so if no store is linked yet, it displays an instant direct setup card right inside "إدارة مشروعي"
  const _origRenderSeller = typeof window.renderSellerDashboard === 'function' ? window.renderSellerDashboard : null;
  window.renderSellerDashboard = function() {
    const html = _origRenderSeller ? _origRenderSeller() : '';
    if (html && html.indexOf('لا يوجد متجر مرتبط بحسابك الحالي') !== -1) {
      const suggestedName = (typeof state !== 'undefined' && state && state.userName) ? state.userName : '';
      return `
        <div class="panel">
          <h3>تفعيل إدارة المشروع</h3>
          <p style="font-size:12.5px;color:var(--text-muted);margin:4px 0 12px;">
            أكمل بيانات مشروعك الأساسية لتبدأ الإدارة والمنتجات والطلبات مباشرة من هنا:
          </p>
          <div class="form-group">
            <label>اسم المشروع / المتجر</label>
            <input id="inlineMgmtStoreName" class="form-control" value="${suggestedName.replace(/"/g, '&quot;')}" placeholder="مثال: ركن الضيافة والمنتجات" />
          </div>
          <div class="form-group">
            <label>اسم المستخدم (اليوزر)</label>
            <input id="inlineMgmtStoreHandle" class="form-control" placeholder="@my_project" />
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="form-group">
              <label>المحافظة</label>
              <input id="inlineMgmtStoreGov" class="form-control" value="صنعاء" placeholder="المحافظة" />
            </div>
            <div class="form-group">
              <label>المدينة / المنطقة</label>
              <input id="inlineMgmtStoreCity" class="form-control" value="المركز" placeholder="المدينة" />
            </div>
          </div>
          <div class="form-group">
            <label>رقم التواصل / واتساب</label>
            <input id="inlineMgmtStorePhone" type="tel" class="form-control" placeholder="مثال: 770000000" />
          </div>
          <div class="form-group">
            <label>نبذة مختصرة عن المشروع</label>
            <input id="inlineMgmtStoreDesc" class="form-control" placeholder="وصف مختصر لمنتجات أو خدمات المشروع" />
          </div>
          <button type="button" class="btn btn-primary" style="width:100%;" onclick="createStoreDirectlyInManagement()">
            فتح لوحة إدارة المشروع الآن ←
          </button>
        </div>
      `;
    }
    return html;
  };
})();


// === Targeted Patch: Seller Portal, Clean Product Cards, Category Discipline & Strict Store Isolation ===
(function applyTargetedMashrooiUpdates() {
  const CANONICAL_CATEGORIES = [
    { id: 'food', name: 'المأكولات والحلويات' },
    { id: 'handmade', name: 'الأعمال اليدوية' },
    { id: 'perfume', name: 'العطور والبخور' },
    { id: 'fashion', name: 'الملابس' },
    { id: 'beauty', name: 'العناية' },
    { id: 'gifts', name: 'الهدايا والتوزيعات' },
    { id: 'other', name: 'أخرى' }
  ];

  const CATEGORY_ALIAS_MAP = {
    'food': 'food',
    'المأكولات والحلويات': 'food',
    'مأكولات': 'food',
    'حلويات': 'food',
    'handmade': 'handmade',
    'crafts': 'handmade',
    'الأعمال اليدوية': 'handmade',
    'الحرف والأعمال اليدوية': 'handmade',
    'perfume': 'perfume',
    'العطور والبخور': 'perfume',
    'عطور': 'perfume',
    'بخور': 'perfume',
    'fashion': 'fashion',
    'الملابس': 'fashion',
    'عبايات': 'fashion',
    'beauty': 'beauty',
    'العناية': 'beauty',
    'gifts': 'gifts',
    'الهدايا والتوزيعات': 'gifts',
    'هدايا': 'gifts',
    'other': 'other',
    'local': 'other',
    'أخرى': 'other'
  };

  function normalizeCategoryId(rawCat) {
    const key = String(rawCat || '').trim();
    if (!key) return 'other';
    if (CATEGORY_ALIAS_MAP[key]) return CATEGORY_ALIAS_MAP[key];
    const lower = key.toLowerCase();
    if (CATEGORY_ALIAS_MAP[lower]) return CATEGORY_ALIAS_MAP[lower];
    const foundByName = (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES))
      ? CATEGORIES.find(c => c && (c.id === key || c.name === key))
      : null;
    return foundByName ? foundByName.id : 'other';
  }
  window.normalizeCategoryId = normalizeCategoryId;

  function normalizeHandle(raw) {
    const cleaned = String(raw || '').trim().replace(/\s+/g, '_');
    if (!cleaned) return '';
    return cleaned.startsWith('@') ? cleaned : '@' + cleaned;
  }

  // Hydrate sellerLoginCategory options from CATEGORIES while keeping exact IDs
  const sellerCatSelect = document.getElementById('sellerLoginCategory');
  if (sellerCatSelect && typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES) && CATEGORIES.length > 0) {
    const prev = sellerCatSelect.value || 'food';
    sellerCatSelect.innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    if ([...sellerCatSelect.options].some(o => o.value === prev)) sellerCatSelect.value = prev;
  }

  // Clean showToast so raw HTML never leaks into toast messages
  const _origShowToast = typeof window.showToast === 'function' ? window.showToast : null;
  window.showToast = function(msg) {
    let text = String(msg || '');
    if (text.indexOf('<') !== -1) {
      const tmp = document.createElement('div');
      tmp.innerHTML = text;
      text = (tmp.textContent || tmp.innerText || '').trim();
    }
    if (!text) text = 'تمت العملية بنجاح';
    if (_origShowToast) {
      _origShowToast(text);
    } else {
      const el = document.getElementById('toast');
      if (el) {
        el.textContent = text;
        el.classList.remove('hidden');
      }
    }
  };

  // Strict per-store isolation & category consistency sanitizer
  function enforceStrictStoreAndCategoryDiscipline() {
    if (typeof state === 'undefined' || !state) return;

    // 1. Deduplicate stores by `id` and normalize category
    if (Array.isArray(state.stores)) {
      const storeById = new Map();
      state.stores.forEach(s => {
        if (!s || !s.id) return;
        const cleanStore = Object.assign({}, s, {
          category: normalizeCategoryId(s.category),
          handle: s.handle ? normalizeHandle(s.handle) : ('@' + s.id)
        });
        const prev = storeById.get(s.id);
        storeById.set(s.id, prev ? Object.assign({}, prev, cleanStore) : cleanStore);
      });
      state.stores = Array.from(storeById.values());
    }

    const storeMap = new Map((state.stores || []).map(s => [s.id, s]));

    // 2. Deduplicate products by `id`, enforce valid owning `storeId`, and align category
    if (Array.isArray(state.products)) {
      const prodById = new Map();
      state.products.forEach(p => {
        if (!p || !p.id) return;
        const sid = p.storeId || p.store_id;
        if (!sid || !storeMap.has(sid)) return;
        const ownerStore = storeMap.get(sid);
        const resolvedCat = p.category ? normalizeCategoryId(p.category) : normalizeCategoryId(ownerStore.category);
        const cleanProd = Object.assign({}, p, {
          storeId: sid,
          category: resolvedCat
        });
        const prev = prodById.get(p.id);
        prodById.set(p.id, prev ? Object.assign({}, prev, cleanProd) : cleanProd);
      });
      state.products = Array.from(prodById.values());
    }

    // 3. Deduplicate orders by `id` and strictly scope each order and its items to its `storeId`
    if (Array.isArray(state.orders)) {
      const orderById = new Map();
      state.orders.forEach(o => {
        if (!o || !o.id) return;
        const sid = o.storeId || o.store_id || (Array.isArray(o.items) && o.items[0] && o.items[0].storeId);
        if (!sid || !storeMap.has(sid)) return;
        const scopedItems = Array.isArray(o.items)
          ? o.items.filter(it => !it.storeId || it.storeId === sid)
          : [];
        const cleanOrd = Object.assign({}, o, {
          storeId: sid,
          items: scopedItems
        });
        const prev = orderById.get(o.id);
        orderById.set(o.id, prev ? Object.assign({}, prev, cleanOrd) : cleanOrd);
      });
      state.orders = Array.from(orderById.values());
    }

    // 4. Deduplicate sellerAccounts by normalized username and ensure 1:1 storeId mapping
    if (Array.isArray(state.sellerAccounts)) {
      const accByUser = new Map();
      state.sellerAccounts.forEach(a => {
        if (!a) return;
        const u = normalizeHandle(a.username || a.name);
        if (!u) return;
        const cleanAcc = Object.assign({}, a, { username: u });
        const prev = accByUser.get(u.toLowerCase());
        accByUser.set(u.toLowerCase(), prev ? Object.assign({}, prev, cleanAcc) : cleanAcc);
      });
      state.sellerAccounts = Array.from(accByUser.values());
    }
  }

  // Wrap saveState so every persistence cycle preserves strict store_id & category discipline
  const _origSaveState = typeof window.saveState === 'function' ? window.saveState : null;
  if (_origSaveState) {
    window.saveState = function() {
      enforceStrictStoreAndCategoryDiscipline();
      return _origSaveState.apply(this, arguments);
    };
  }

  // Clean 2-column product card renderer matching `1000096027.jpg` (no hearts, no status pills, no overlapping old prices)
  window.renderProductCard = function(p) {
    const store = (state.stores || []).find(s => s && s.id === p.storeId);
    const storeSubtitle = store ? `${store.name} • ${store.gov || ''}`.replace(/ • $/, '') : '';
    const safeName = String(p.name || '').replace(/"/g, '&quot;');
    const priceLabel = typeof formatYER === 'function' ? formatYER(p.price) : `${p.price} ر.ي`;
    return `
      <div class="product-card" data-store-id="${p.storeId || ''}" data-category="${normalizeCategoryId(p.category)}">
        <div class="product-img-wrap" onclick="openProductModal('${p.id}')">
          <img src="${p.image || './assets/cat-other.png'}" alt="${safeName}" loading="lazy" onerror="this.onerror=null;this.src='./assets/cat-other.png';" />
        </div>
        <div class="product-body">
          <div>
            <div class="product-store">${storeSubtitle}</div>
            <div class="product-title" onclick="openProductModal('${p.id}')">${p.name}</div>
          </div>
          <div>
            <div class="price-row">
              <span class="price-now">${priceLabel}</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-primary" onclick="addToCart('${p.id}')">+ للسلة</button>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // Seller Login Gate matching `1000095983_2.jpg` fields (Name, Username, Recovery Word, Phone, Main Category)
  window.submitSellerLogin = function() {
    const name = (document.getElementById('sellerLoginName')?.value || '').trim();
    const rawUser = (document.getElementById('sellerLoginUser')?.value || '').trim();
    const recoveryWord = (document.getElementById('sellerLoginRecovery')?.value || '').trim();
    const phone = (document.getElementById('sellerLoginPhone')?.value || '').trim();
    const chosenCat = normalizeCategoryId(document.getElementById('sellerLoginCategory')?.value || 'food');

    if (!name || !rawUser || !recoveryWord || !phone) {
      showToast('يرجى تعبئة اسم المشروع، اسم المستخدم، كلمة مرور الاسترجاع، ورقم الهاتف');
      return;
    }

    const username = normalizeHandle(rawUser);
    if (!Array.isArray(state.sellerAccounts)) state.sellerAccounts = [];
    if (!Array.isArray(state.stores)) state.stores = [];

    // Match account strictly by normalized @username (no random switching across accounts)
    let acc = state.sellerAccounts.find(a => a && normalizeHandle(a.username).toLowerCase() === username.toLowerCase());

    if (acc) {
      if (acc.recoveryWord && acc.recoveryWord !== recoveryWord) {
        showToast('كلمة مرور الاسترجاع غير صحيحة لهذا الحساب');
        return;
      }
      acc.name = name;
      acc.phone = phone;
      if (!acc.recoveryWord) acc.recoveryWord = recoveryWord;
    } else {
      const uniqueStoreId = 's_' + Date.now() + '_' + Math.floor(100 + Math.random() * 900);
      const newStore = {
        id: uniqueStoreId,
        slug: 'store-' + Math.floor(1000 + Math.random() * 9000),
        name,
        handle: username,
        icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" />',
        avatarUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
        cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
        promoTitle: `أهلاً بكم في متجر ${name} على منصة مشروعي`,
        promoBadge: 'متجر معتمد',
        description: `مشروع منزلي متخصص في ${name}`,
        gov: 'صنعاء',
        city: 'المركز',
        whatsapp: phone,
        category: chosenCat,
        approved: true,
        paused: false,
        featured: false,
        womenLed: true,
        deliveryFee: 1000,
        deliveryNote: `توصيل مباشر بإدارة ${name}`,
        rating: 5.0,
        visitors: 1
      };
      state.stores.unshift(newStore);
      acc = {
        name,
        username,
        email: `${username.replace(/^@/, '')}@mashrooi.local`,
        password: recoveryWord,
        recoveryWord,
        phone,
        storeId: uniqueStoreId
      };
      state.sellerAccounts.push(acc);
    }

    // Ensure the account's store exists and carries the exact chosen category and handle
    let targetStore = state.stores.find(s => s && s.id === acc.storeId);
    if (!targetStore) {
      const recoveredStoreId = acc.storeId || ('s_' + Date.now() + '_' + Math.floor(100 + Math.random() * 900));
      targetStore = {
        id: recoveredStoreId,
        slug: recoveredStoreId,
        name,
        handle: username,
        icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-store-custom.jpg\';" />',
        avatarUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
        cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
        promoTitle: `أهلاً بكم في متجر ${name} على منصة مشروعي`,
        promoBadge: 'متجر معتمد',
        description: `مشروع منزلي متخصص في ${name}`,
        gov: 'صنعاء',
        city: 'المركز',
        whatsapp: phone,
        category: chosenCat,
        approved: true,
        paused: false,
        featured: false,
        womenLed: true,
        deliveryFee: 1000,
        deliveryNote: `توصيل مباشر بإدارة ${name}`,
        rating: 5.0,
        visitors: 1
      };
      acc.storeId = recoveredStoreId;
      state.stores.unshift(targetStore);
    } else {
      targetStore.name = name;
      targetStore.handle = username;
      targetStore.whatsapp = phone;
      targetStore.category = chosenCat;
    }

    state.activeSellerStoreId = targetStore.id;
    state.sellerTab = 'profile';
    state.role = 'seller';
    state.loggedIn = true;
    state.userName = name;

    saveState();

    if (typeof syncSellerAccountToSupabase === 'function') {
      Promise.resolve().then(() => syncSellerAccountToSupabase(acc)).catch(() => {});
    }
    if (typeof syncStoreToSupabase === 'function') {
      Promise.resolve().then(() => syncStoreToSupabase(targetStore)).catch(() => {});
    }

    if (typeof completeLoginAndEnter === 'function') {
      completeLoginAndEnter('seller', name, 'account');
    } else if (typeof navigateTo === 'function') {
      navigateTo('account');
    }
  };

  // Account recovery using Username + Recovery Word only
  window.openSellerRecoveryModal = function() {
    if (typeof showModal === 'function') showModal('recoveryModal');
    const modal = document.getElementById('recoveryModal');
    if (!modal) return;
    const preUser = (document.getElementById('sellerLoginUser')?.value || '').trim();
    modal.innerHTML = `
      <h3 style="margin-bottom:6px;">🔐 استرجاع الحساب</h3>
      <p style="font-size:12px;color:var(--text-muted);margin-bottom:12px;">
        أدخل اسم المستخدم (اليوزر) وكلمة مرور الاسترجاع لاستعادة بيانات متجرك مباشرة.
      </p>
      <div class="form-group">
        <label>اسم المستخدم (اليوزر)</label>
        <input id="recUsername" class="form-control" value="${preUser.replace(/"/g, '&quot;')}" placeholder="@my_store_user" />
      </div>
      <div class="form-group">
        <label>كلمة مرور الاسترجاع</label>
        <input id="recWord" type="password" class="form-control" placeholder="أدخل كلمة مرور الاسترجاع" onkeydown="if(event.key==='Enter'){event.preventDefault();processSellerRecovery();}" />
      </div>
      <div class="card-actions">
        <button type="button" class="btn btn-primary" onclick="processSellerRecovery()">تأكيد الاسترجاع</button>
        <button type="button" class="btn btn-outline" onclick="hideModals()">إغلاق</button>
      </div>
    `;
  };

  window.processSellerRecovery = function() {
    const rawUser = (document.getElementById('recUsername')?.value || '').trim();
    const word = (document.getElementById('recWord')?.value || '').trim();
    if (!rawUser || !word) {
      showToast('يرجى إدخال اسم المستخدم وكلمة مرور الاسترجاع');
      return;
    }
    const normUser = normalizeHandle(rawUser).toLowerCase();
    const acc = (state.sellerAccounts || []).find(a => a && normalizeHandle(a.username).toLowerCase() === normUser);
    if (!acc) {
      showToast('لم يتم العثور على حساب بهذا اسم المستخدم');
      return;
    }
    if (!acc.recoveryWord || acc.recoveryWord !== word) {
      showToast('كلمة مرور الاسترجاع غير صحيحة');
      return;
    }
    if (typeof hideModals === 'function') hideModals();
    const linkedStore = (state.stores || []).find(s => s && s.id === acc.storeId);
    if (document.getElementById('sellerLoginName')) document.getElementById('sellerLoginName').value = acc.name || (linkedStore ? linkedStore.name : '');
    if (document.getElementById('sellerLoginUser')) document.getElementById('sellerLoginUser').value = acc.username;
    if (document.getElementById('sellerLoginRecovery')) document.getElementById('sellerLoginRecovery').value = acc.recoveryWord;
    if (document.getElementById('sellerLoginPhone')) document.getElementById('sellerLoginPhone').value = acc.phone || (linkedStore ? linkedStore.whatsapp : '');
    if (document.getElementById('sellerLoginCategory') && linkedStore && linkedStore.category) {
      document.getElementById('sellerLoginCategory').value = normalizeCategoryId(linkedStore.category);
    }
    showToast('تم استرجاع بيانات الحساب بنجاح ✅');
  };

  // Ensure published products inherit their owning store's normalized category & strict storeId
  const _origPublishStorePost = typeof window.publishStorePost === 'function' ? window.publishStorePost : null;
  if (_origPublishStorePost) {
    window.publishStorePost = async function(storeId) {
      const targetStore = (state.stores || []).find(s => s && s.id === storeId);
      if (targetStore) {
        targetStore.category = normalizeCategoryId(targetStore.category);
      }
      const res = await _origPublishStorePost.apply(this, arguments);
      enforceStrictStoreAndCategoryDiscipline();
      if (typeof saveState === 'function') saveState();
      return res;
    };
  }

  // Instant Live Sync (Supabase Realtime + fast resilient polling)
  let livePullInProgress = false;
  async function syncLiveUpdatesImmediately() {
    if (livePullInProgress) return;
    livePullInProgress = true;
    try {
      if (typeof window.pullFullCloudSnapshotV58 === 'function') {
        await window.pullFullCloudSnapshotV58();
      } else {
        if (typeof loadStoresFromSupabase === 'function') await loadStoresFromSupabase();
        if (typeof loadProductsFromSupabase === 'function') await loadProductsFromSupabase();
        if (typeof loadOrdersFromSupabase === 'function') await loadOrdersFromSupabase();
      }
      enforceStrictStoreAndCategoryDiscipline();
      if (typeof saveState === 'function') saveState();

      const active = document.activeElement;
      const isTyping = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT');
      if (!isTyping && typeof renderCurrentPage === 'function') {
        renderCurrentPage();
      }
      if (typeof updateBadges === 'function') updateBadges();
    } catch (_) {
    } finally {
      livePullInProgress = false;
    }
  }

  if (window.supabaseClient && typeof window.supabaseClient.channel === 'function') {
    try {
      window.supabaseClient
        .channel('mashrooi-strict-live-sync-v92')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'stores' }, () => syncLiveUpdatesImmediately())
        .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => syncLiveUpdatesImmediately())
        .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => syncLiveUpdatesImmediately())
        .subscribe();
    } catch (_) {}
  }

  window.addEventListener('online', syncLiveUpdatesImmediately);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncLiveUpdatesImmediately();
  });
  setInterval(syncLiveUpdatesImmediately, 8000);

  enforceStrictStoreAndCategoryDiscipline();
})();


// === Exact Tweaks: Product Option ("الحجم الاصلي"), WhatsApp Support (+967713432653), and Admin Offers + Duration ===
(function applyExactRequestedTweaks() {
  const WA_SUPPORT_URL = 'https://wa.me/967713432653';

  // Route any support email/link directly to WhatsApp +967713432653
  document.querySelectorAll('a[href^="mailto:saharfahed02@gmail.com"]').forEach(el => {
    el.setAttribute('href', WA_SUPPORT_URL);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });
  window.copySupportEmail = function() {
    window.open(WA_SUPPORT_URL, '_blank', 'noopener,noreferrer');
  };

  // Enhance openProductModal so "الحجم الاصلي" appears alongside "قياسي" without altering the rest of the modal
  const _origOpenProductModal = typeof window.openProductModal === 'function' ? window.openProductModal : null;
  if (_origOpenProductModal) {
    window.openProductModal = function(productId) {
      const p = (state.products || []).find(x => x && x.id === productId);
      if (p) {
        const rawOpts = Array.isArray(p.options) ? p.options.slice() : (p.options ? [p.options] : []);
        const normalizedOpts = rawOpts.filter(Boolean);
        if (normalizedOpts.length === 0) {
          normalizedOpts.push('قياسي', 'الحجم الاصلي');
        } else {
          if (normalizedOpts.includes('قياسي') && !normalizedOpts.includes('الحجم الاصلي')) {
            const idx = normalizedOpts.indexOf('قياسي');
            normalizedOpts.splice(idx + 1, 0, 'الحجم الاصلي');
          } else if (!normalizedOpts.includes('الحجم الاصلي')) {
            normalizedOpts.push('الحجم الاصلي');
          }
        }
        p._displayOptions = normalizedOpts;
      }
      const res = _origOpenProductModal.apply(this, arguments);
      const sel = document.getElementById('selectedProdOption');
      if (sel && p && Array.isArray(p._displayOptions)) {
        sel.innerHTML = p._displayOptions.map(o => `<option value="${String(o).replace(/"/g, '&quot;')}">${o}</option>`).join('');
      }
      return res;
    };
  }

  // Ensure featured offers display admin-added offers & offer duration + store owner cleanly in "عروض ومشاريع بارزة"
  // while keeping "مشروع مقترح لك" and the rest of renderHome intact.
  const _origRenderHome = typeof window.renderHome === 'function' ? window.renderHome : null;
  if (_origRenderHome) {
    window.renderHome = function() {
      const res = _origRenderHome.apply(this, arguments);
      const main = document.getElementById('mainContent');
      if (!main) return res;

      const carousel = main.querySelector('.play-carousel');
      if (carousel && typeof state !== 'undefined' && state) {
        const adminOffers = Array.isArray(state.adminOffers) ? state.adminOffers.filter(o => o && o.active !== false) : [];
        const approvedStores = typeof getApprovedStores === 'function' ? getApprovedStores() : (state.stores || []);
        const ownerNameOf = (store) => (store && (store.ownerName || store.sellerName || store.name)) || '';

        if (adminOffers.length > 0) {
          carousel.innerHTML = adminOffers.map(offer => {
            const linkedStore = approvedStores.find(s => s && s.id === (offer.storeId || offer.store_id))
              || approvedStores.find(s => s && offer.storeName && s.name === offer.storeName)
              || approvedStores[0];
            const storeId = linkedStore ? linkedStore.id : (offer.storeId || '');
            const storeName = offer.storeName || (linkedStore ? linkedStore.name : 'متجر معتمد');
            const ownerName = offer.ownerName || ownerNameOf(linkedStore);
            const durationText = offer.duration || offer.offerDuration || offer.period || offer.promoBadge || '';
            const offerTitle = offer.title || offer.promoTitle || offer.name || '';
            const coverImg = offer.image || offer.cover || (linkedStore ? linkedStore.cover : './assets/cat-other.png');

            return `
              <div class="play-card">
                <div class="play-cover" style="background-image: url('${coverImg}')" ${storeId ? `onclick="openStoreModal('${storeId}')"` : ''}>
                  ${durationText ? `<span class="play-badge">${durationText}</span>` : ''}
                  ${offerTitle ? `<div class="play-cover-title">${offerTitle}</div>` : ''}
                </div>
                <div class="play-store-bar">
                  <div class="play-store-info">
                    ${linkedStore && typeof renderStoreAvatar === 'function' ? renderStoreAvatar(linkedStore, 'play-store-icon') : ''}
                    <div class="play-store-meta">
                      <h4>${storeName}</h4>
                      ${ownerName ? `<span>${ownerName}</span>` : ''}
                    </div>
                  </div>
                  ${storeId ? `<button class="btn-play" onclick="openStoreModal('${storeId}')">تصفح المتجر</button>` : ''}
                </div>
              </div>
            `;
          }).join('');
        } else if (Array.isArray(approvedStores) && approvedStores.length > 0) {
          carousel.innerHTML = approvedStores.map(store => {
            const ownerName = store.ownerName || store.sellerName || '';
            const durationText = store.offerDuration || store.duration || store.promoBadge || '';
            const offerTitle = store.adminOfferTitle || store.promoTitle || '';
            return `
              <div class="play-card">
                <div class="play-cover" style="background-image: url('${store.cover}')" onclick="openStoreModal('${store.id}')">
                  ${durationText ? `<span class="play-badge">${durationText}</span>` : ''}
                  ${offerTitle ? `<div class="play-cover-title">${offerTitle}</div>` : ''}
                </div>
                <div class="play-store-bar">
                  <div class="play-store-info">
                    ${typeof renderStoreAvatar === 'function' ? renderStoreAvatar(store, 'play-store-icon') : ''}
                    <div class="play-store-meta">
                      <h4>${store.name}</h4>
                      ${ownerName ? `<span>${ownerName}</span>` : ''}
                    </div>
                  </div>
                  <button class="btn-play" onclick="openStoreModal('${store.id}')">تصفح المتجر</button>
                </div>
              </div>
            `;
          }).join('');
        }
      }
      return res;
    };
  }
})();


// === Admin Dashboard Offer Creator (Offer Image, Description, Duration & Project Owner / Store) ===
(function initAdminOfferCreator() {
  if (!Array.isArray(window.state?.adminOffers)) {
    if (typeof state !== 'undefined' && state && !Array.isArray(state.adminOffers)) {
      state.adminOffers = [];
    }
  }

  window.addAdminFeaturedOffer = async function() {
    if (typeof state === 'undefined' || !state) return;
    if (!Array.isArray(state.adminOffers)) state.adminOffers = [];

    const storeId = (document.getElementById('adminOfferStoreSelect')?.value || '').trim();
    const ownerNameInput = (document.getElementById('adminOfferOwner')?.value || '').trim();
    const titleInput = (document.getElementById('adminOfferTitle')?.value || '').trim();
    const descInput = (document.getElementById('adminOfferDesc')?.value || '').trim();
    const durationInput = (document.getElementById('adminOfferDuration')?.value || '').trim();

    let imageUrl = '';
    if (typeof resolveImageInput === 'function') {
      imageUrl = await resolveImageInput('adminOfferImg', 'adminOfferImgFile', 'offers');
    } else {
      imageUrl = (document.getElementById('adminOfferImg')?.value || '').trim();
    }

    const linkedStore = (state.stores || []).find(s => s && s.id === storeId) || (state.stores && state.stores[0]) || null;
    const resolvedStoreId = linkedStore ? linkedStore.id : storeId;
    const resolvedStoreName = linkedStore ? linkedStore.name : 'متجر';
    const resolvedOwnerName = ownerNameInput || (linkedStore && (linkedStore.ownerName || linkedStore.sellerName)) || resolvedStoreName;
    const resolvedImage = imageUrl || (linkedStore && (linkedStore.cover || linkedStore.avatarUrl)) || './assets/cat-other.png';
    const resolvedDesc = descInput || titleInput || '';
    const resolvedDuration = durationInput || '';

    if (!resolvedStoreId) {
      if (typeof showToast === 'function') showToast('يرجى اختيار صاحب المشروع / المتجر');
      return;
    }

    const offerObj = {
      id: 'offer_' + Date.now() + '_' + Math.floor(100 + Math.random() * 900),
      storeId: resolvedStoreId,
      storeName: resolvedStoreName,
      ownerName: resolvedOwnerName,
      title: titleInput || resolvedDesc,
      description: resolvedDesc,
      duration: resolvedDuration,
      promoBadge: resolvedDuration,
      promoTitle: resolvedDesc,
      image: resolvedImage,
      cover: resolvedImage,
      active: true,
      createdAt: new Date().toISOString()
    };

    state.adminOffers.unshift(offerObj);
    if (typeof saveState === 'function') saveState();
    if (typeof showToast === 'function') showToast('تمت إضافة العرض بنجاح ✅');
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  window.deleteAdminFeaturedOffer = function(offerId) {
    if (typeof state === 'undefined' || !state || !Array.isArray(state.adminOffers)) return;
    state.adminOffers = state.adminOffers.filter(o => o && o.id !== offerId);
    if (typeof saveState === 'function') saveState();
    if (typeof showToast === 'function') showToast('تم حذف العرض');
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  const _origRenderAdminDashboard = typeof window.renderAdminDashboard === 'function' ? window.renderAdminDashboard : null;
  if (_origRenderAdminDashboard) {
    window.renderAdminDashboard = function() {
      const baseHtml = _origRenderAdminDashboard.apply(this, arguments);
      const stores = (typeof state !== 'undefined' && state && Array.isArray(state.stores)) ? state.stores : [];
      const offers = (typeof state !== 'undefined' && state && Array.isArray(state.adminOffers)) ? state.adminOffers : [];

      const storeOptionsHtml = stores.map(s => {
        const ownerLabel = s.ownerName || s.sellerName || '';
        const text = ownerLabel ? `${s.name} — ${ownerLabel}` : s.name;
        return `<option value="${String(s.id).replace(/"/g, '&quot;')}">${text}</option>`;
      }).join('');

      const offersListHtml = offers.length === 0
        ? `<p style="font-size:12px;color:var(--text-muted);margin-top:10px;">لا توجد عروض مضافة حالياً.</p>`
        : `<div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
            ${offers.map(o => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px;border:1px solid var(--primary-light);border-radius:12px;background:#F9FBF9;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <img src="${o.image || './assets/cat-other.png'}" alt="" style="width:52px;height:52px;object-fit:cover;border-radius:10px;flex-shrink:0;" onerror="this.onerror=null;this.src='./assets/cat-other.png';" />
                  <div style="min-width:0;">
                    <strong style="font-size:13px;display:block;">${o.storeName || ''} ${o.ownerName ? '• ' + o.ownerName : ''}</strong>
                    ${o.description ? `<div style="font-size:12px;color:var(--text-muted);">${o.description}</div>` : ''}
                    ${o.duration ? `<span style="font-size:11px;color:var(--primary);font-weight:700;">المدة: ${o.duration}</span>` : ''}
                  </div>
                </div>
                <button type="button" class="btn btn-danger" onclick="deleteAdminFeaturedOffer('${o.id}')">حذف</button>
              </div>
            `).join('')}
          </div>`;

      const offerCreatorPanel = `
        <div class="panel" id="adminFeaturedOfferPanel">
          <h3 style="margin-bottom:10px;">🎁 إضافة عرض بارز (صورة العرض + الوصف + المدة + صاحب المشروع / المتجر)</h3>
          <div class="form-group">
            <label for="adminOfferStoreSelect">صاحب المشروع / المتجر</label>
            <select id="adminOfferStoreSelect" class="form-control" onchange="(function(sel){const st=(state.stores||[]).find(x=>x.id===sel.value);const ow=document.getElementById('adminOfferOwner');if(st&&ow&&!ow.value){ow.value=st.ownerName||st.sellerName||st.name||'';}})(this)">
              ${storeOptionsHtml}
            </select>
          </div>
          <div class="form-group">
            <label for="adminOfferOwner">اسم صاحب المشروع</label>
            <input id="adminOfferOwner" class="form-control" placeholder="مثال: سحر فهد" />
          </div>
          <div class="form-group">
            <label for="adminOfferImg">صورة العرض (رابط أو رفع صورة)</label>
            <input id="adminOfferImg" class="form-control" placeholder="https://... أو ارفع صورة العرض" />
            <input id="adminOfferImgFile" type="file" accept="image/*" class="form-control" style="margin-top:6px;" onchange="if(typeof handleImageFileUpload==='function'){handleImageFileUpload(this,'adminOfferImg','offers');}" />
          </div>
          <div class="form-group">
            <label for="adminOfferDesc">وصف العرض</label>
            <textarea id="adminOfferDesc" class="form-control" rows="2" placeholder="اكتب وصف العرض..."></textarea>
          </div>
          <div class="form-group">
            <label for="adminOfferDuration">مدة العرض</label>
            <input id="adminOfferDuration" class="form-control" placeholder="مثال: 3 أيام / حتى نهاية الأسبوع" />
          </div>
          <button type="button" class="btn btn-primary" style="width:100%;" onclick="addAdminFeaturedOffer()">إضافة العرض</button>
          ${offersListHtml}
        </div>
      `;

      return baseHtml + offerCreatorPanel;
    };
  }
})();


// === Safe Supabase Sync Bridge for `admin_offers` (With Graceful Fallback) ===
(function initAdminOffersSupabaseBridge() {
  if (!window.supabaseClient) return;

  window.syncAdminOfferToSupabase = async function(offerObj) {
    if (!offerObj || !offerObj.id) return;
    try {
      const payload = {
        id: offerObj.id,
        store_id: offerObj.storeId || null,
        store_name: offerObj.storeName || '',
        owner_name: offerObj.ownerName || '',
        title: offerObj.title || '',
        description: offerObj.description || '',
        duration: offerObj.duration || '',
        image: offerObj.image || '',
        active: offerObj.active !== false,
        created_at: offerObj.createdAt || new Date().toISOString()
      };
      const { error } = await window.supabaseClient
        .from('admin_offers')
        .upsert(payload, { onConflict: 'id' });
      if (error && !/does not exist|schema cache/i.test(error.message || '')) {
        console.warn('admin_offers sync note:', error.message);
      }
    } catch (_) {}
  };

  window.deleteAdminOfferFromSupabase = async function(offerId) {
    if (!offerId) return;
    try {
      const { error } = await window.supabaseClient
        .from('admin_offers')
        .delete()
        .eq('id', offerId);
      if (error && !/does not exist|schema cache/i.test(error.message || '')) {
        console.warn('admin_offers delete note:', error.message);
      }
    } catch (_) {}
  };

  window.loadAdminOffersFromSupabase = async function() {
    if (typeof state === 'undefined' || !state) return;
    try {
      const { data, error } = await window.supabaseClient
        .from('admin_offers')
        .select('*')
        .order('created_at', { ascending: false });
      if (error || !Array.isArray(data)) return;
      if (!Array.isArray(state.adminOffers)) state.adminOffers = [];

      const byId = new Map();
      state.adminOffers.forEach(o => { if (o && o.id) byId.set(o.id, o); });
      data.forEach(row => {
        if (!row || !row.id || row.active === false) return;
        const mapped = {
          id: row.id,
          storeId: row.store_id || '',
          storeName: row.store_name || '',
          ownerName: row.owner_name || '',
          title: row.title || row.description || '',
          description: row.description || row.title || '',
          duration: row.duration || '',
          promoBadge: row.duration || '',
          promoTitle: row.description || row.title || '',
          image: row.image || '',
          cover: row.image || '',
          active: true,
          createdAt: row.created_at || new Date().toISOString()
        };
        byId.set(mapped.id, Object.assign({}, byId.get(mapped.id) || {}, mapped));
      });
      state.adminOffers = Array.from(byId.values());
    } catch (_) {}
  };

  const _origAddOffer = typeof window.addAdminFeaturedOffer === 'function' ? window.addAdminFeaturedOffer : null;
  if (_origAddOffer) {
    window.addAdminFeaturedOffer = async function() {
      await _origAddOffer.apply(this, arguments);
      const latest = Array.isArray(state?.adminOffers) ? state.adminOffers[0] : null;
      if (latest && typeof window.syncAdminOfferToSupabase === 'function') {
        await window.syncAdminOfferToSupabase(latest);
      }
    };
  }

  const _origDelOffer = typeof window.deleteAdminFeaturedOffer === 'function' ? window.deleteAdminFeaturedOffer : null;
  if (_origDelOffer) {
    window.deleteAdminFeaturedOffer = function(offerId) {
      const res = _origDelOffer.apply(this, arguments);
      if (typeof window.deleteAdminOfferFromSupabase === 'function') {
        Promise.resolve().then(() => window.deleteAdminOfferFromSupabase(offerId)).catch(() => {});
      }
      return res;
    };
  }

  // Load admin offers on startup if table exists
  setTimeout(() => {
    if (typeof window.loadAdminOffersFromSupabase === 'function') {
      window.loadAdminOffersFromSupabase().then(() => {
        if (typeof saveState === 'function') saveState();
      }).catch(() => {});
    }
  }, 600);
})();


// === Strict Blue-Circle Rule: Show ONLY Admin-Added Offers in `.play-carousel` (No Stores Fallback) ===
(function enforceBlueCircleAdminOffersOnly() {
  const _origRenderHome = typeof window.renderHome === 'function' ? window.renderHome : null;
  if (!_origRenderHome) return;

  window.renderHome = function() {
    const res = _origRenderHome.apply(this, arguments);
    const main = document.getElementById('mainContent');
    if (!main) return res;

    const carousel = main.querySelector('.play-carousel');
    if (!carousel) return res;

    const adminOffers = (typeof state !== 'undefined' && state && Array.isArray(state.adminOffers))
      ? state.adminOffers.filter(o => o && o.active !== false)
      : [];

    if (adminOffers.length === 0) {
      carousel.innerHTML = '';
      carousel.style.display = 'none';
      return res;
    }

    carousel.style.display = '';
    const approvedStores = (typeof state !== 'undefined' && state && Array.isArray(state.stores))
      ? state.stores
      : [];

    carousel.innerHTML = adminOffers.map(offer => {
      const linkedStore = approvedStores.find(s => s && s.id === (offer.storeId || offer.store_id))
        || approvedStores.find(s => s && offer.storeName && s.name === offer.storeName)
        || null;
      const storeId = linkedStore ? linkedStore.id : (offer.storeId || '');
      const storeName = offer.storeName || (linkedStore ? linkedStore.name : '');
      const ownerName = offer.ownerName || (linkedStore && (linkedStore.ownerName || linkedStore.sellerName)) || '';
      const durationText = offer.duration || offer.offerDuration || offer.period || '';
      const offerDesc = offer.description || offer.title || offer.promoTitle || '';
      const coverImg = offer.image || offer.cover || (linkedStore ? linkedStore.cover : './assets/cat-other.png');

      return `
        <div class="play-card">
          <div class="play-cover" style="background-image: url('${coverImg}')" ${storeId ? `onclick="openStoreModal('${storeId}')"` : ''}>
            ${durationText ? `<span class="play-badge">${durationText}</span>` : ''}
            ${offerDesc ? `<div class="play-cover-title">${offerDesc}</div>` : ''}
          </div>
          <div class="play-store-bar">
            <div class="play-store-info">
              ${linkedStore && typeof renderStoreAvatar === 'function' ? renderStoreAvatar(linkedStore, 'play-store-icon') : ''}
              <div class="play-store-meta">
                ${storeName ? `<h4>${storeName}</h4>` : ''}
                ${ownerName ? `<span>${ownerName}</span>` : ''}
              </div>
            </div>
            ${storeId ? `<button class="btn-play" onclick="openStoreModal('${storeId}')">تصفح المتجر</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    return res;
  };
})();


// === Switch Product Image to Original Published Size on "الحجم الاصلي" ===
(function initOriginalSizeOptionImageToggle() {
  function applyOptionImageMode(modalEl, optionVal) {
    if (!modalEl) return;
    const imgEl = modalEl.querySelector('img');
    if (!imgEl) return;
    const isOriginal = String(optionVal || '').trim() === 'الحجم الاصلي';
    if (isOriginal) {
      imgEl.style.width = 'auto';
      imgEl.style.maxWidth = '100%';
      imgEl.style.height = 'auto';
      imgEl.style.maxHeight = '75vh';
      imgEl.style.objectFit = 'contain';
      imgEl.style.display = 'block';
      imgEl.style.margin = '0 auto 12px auto';
    } else {
      imgEl.style.width = '100%';
      imgEl.style.maxWidth = '100%';
      imgEl.style.height = '200px';
      imgEl.style.maxHeight = 'none';
      imgEl.style.objectFit = 'cover';
      imgEl.style.margin = '0 0 12px 0';
    }
  }

  const _origOpenProductModal = typeof window.openProductModal === 'function' ? window.openProductModal : null;
  if (_origOpenProductModal) {
    window.openProductModal = function(productId) {
      const res = _origOpenProductModal.apply(this, arguments);
      const modalEl = document.getElementById('productModal');
      const selEl = document.getElementById('selectedProdOption');
      if (modalEl && selEl) {
        applyOptionImageMode(modalEl, selEl.value);
        selEl.onchange = function() {
          applyOptionImageMode(modalEl, selEl.value);
        };
      }
      return res;
    };
  }
})();


// === Show "تقييم التطبيق" in Side Drawer for Both Customer & Seller ===
(function ensureDrawerAppRatingForCustomerAndSeller() {
  function syncRatingBtnVisibility() {
    const btn = document.querySelector('#sideDrawer [data-role-visible]');
    if (!btn) return;
    const r = (typeof state !== 'undefined' && state && state.role) || 'customer';
    btn.style.display = (r === 'customer' || r === 'seller' || r === 'admin') ? '' : 'none';
  }

  const _origUpdateBadges = typeof window.updateBadges === 'function' ? window.updateBadges : null;
  if (_origUpdateBadges) {
    window.updateBadges = function() {
      const res = _origUpdateBadges.apply(this, arguments);
      syncRatingBtnVisibility();
      return res;
    };
  }

  const _origToggleSidebar = typeof window.toggleSidebar === 'function' ? window.toggleSidebar : null;
  if (_origToggleSidebar) {
    window.toggleSidebar = function() {
      const res = _origToggleSidebar.apply(this, arguments);
      syncRatingBtnVisibility();
      return res;
    };
  }

  syncRatingBtnVisibility();
})();


// === Instant Cloud Sync on User Entry, Exit, Logout & Any Store/Product/Offer Change ===
(function initInstantEntryExitAndLiveSyncV92_21() {
  async function triggerFullLiveSync(includeOffers) {
    try {
      if (typeof window.pullFullCloudSnapshotV58 === 'function') {
        await window.pullFullCloudSnapshotV58();
      } else {
        if (typeof loadStoresFromSupabase === 'function') await loadStoresFromSupabase();
        if (typeof loadProductsFromSupabase === 'function') await loadProductsFromSupabase();
        if (typeof loadOrdersFromSupabase === 'function') await loadOrdersFromSupabase();
      }
      if (includeOffers && typeof window.loadAdminOffersFromSupabase === 'function') {
        await window.loadAdminOffersFromSupabase();
      }
      if (typeof saveState === 'function') saveState();
      if (typeof updateBadges === 'function') updateBadges();
      const active = document.activeElement;
      const typing = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT');
      if (!typing && typeof renderCurrentPage === 'function') {
        renderCurrentPage();
      }
    } catch (_) {}
  }

  // Sync immediately when user enters or returns to the app
  window.addEventListener('pageshow', () => { triggerFullLiveSync(true); });
  window.addEventListener('focus', () => { triggerFullLiveSync(true); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      triggerFullLiveSync(true);
    } else if (typeof saveState === 'function') {
      saveState();
    }
  });

  // Persist state immediately right before exit/unload
  window.addEventListener('pagehide', () => {
    if (typeof saveState === 'function') saveState();
  });
  window.addEventListener('beforeunload', () => {
    if (typeof saveState === 'function') saveState();
  });

  // Sync when entering via login or exiting via logout
  const _origCompleteLogin = typeof window.completeLoginAndEnter === 'function' ? window.completeLoginAndEnter : null;
  if (_origCompleteLogin) {
    window.completeLoginAndEnter = function() {
      const res = _origCompleteLogin.apply(this, arguments);
      setTimeout(() => { triggerFullLiveSync(true); }, 120);
      return res;
    };
  }

  const _origLogoutGate = typeof window.logoutToGate === 'function' ? window.logoutToGate : null;
  if (_origLogoutGate) {
    window.logoutToGate = function() {
      if (typeof saveState === 'function') saveState();
      const res = _origLogoutGate.apply(this, arguments);
      setTimeout(() => { triggerFullLiveSync(true); }, 120);
      return res;
    };
  }

  const _origLogoutSafe = typeof window.logoutCurrentSessionSafe === 'function' ? window.logoutCurrentSessionSafe : null;
  if (_origLogoutSafe) {
    window.logoutCurrentSessionSafe = function() {
      if (typeof saveState === 'function') saveState();
      const res = _origLogoutSafe.apply(this, arguments);
      setTimeout(() => { triggerFullLiveSync(true); }, 120);
      return res;
    };
  }

  // Subscribe to `admin_offers` realtime changes if Supabase Realtime is active
  if (window.supabaseClient && typeof window.supabaseClient.channel === 'function') {
    try {
      window.supabaseClient
        .channel('mashrooi-admin-offers-live-v92')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'admin_offers' }, () => {
          triggerFullLiveSync(true);
        })
        .subscribe();
    } catch (_) {}
  }

  // Initial sync on user entry
  setTimeout(() => { triggerFullLiveSync(true); }, 350);
})();


// === Admin Verification Plan Selector & Activation Panel ===
(function initAdminVerificationPlanControl() {
  const DAYS_BY_PLAN = {
    weekly: 7,
    monthly: 30,
    quarterly: 90,
    yearly: 365
  };

  window.adminActivateSelectedVerificationPlan = function() {
    if (typeof state === 'undefined' || !state || !Array.isArray(state.stores)) return;
    const storeId = (document.getElementById('adminVerifyStoreSelect')?.value || '').trim();
    const planId = (document.getElementById('adminVerifyPlanSelect')?.value || 'weekly').trim();
    const store = state.stores.find(s => s && s.id === storeId);
    if (!store) {
      if (typeof showToast === 'function') showToast('يرجى اختيار المتجر أولاً');
      return;
    }

    const plan = (typeof VERIFICATION_PLANS !== 'undefined' && Array.isArray(VERIFICATION_PLANS))
      ? (VERIFICATION_PLANS.find(p => p.id === planId) || VERIFICATION_PLANS[0])
      : { id: planId, title: planId, priceYER: 500 };

    const nowTs = Date.now();
    const days = DAYS_BY_PLAN[plan.id] || 7;
    const expiresAtIso = new Date(nowTs + days * 24 * 60 * 60 * 1000).toISOString();

    store.verification = {
      verified: true,
      planId: plan.id,
      planLabel: plan.title,
      priceYER: plan.priceYER,
      verifiedAt: new Date(nowTs).toISOString(),
      expiresAt: expiresAtIso,
      activatedBy: 'admin'
    };

    if (typeof saveState === 'function') saveState();
    if (typeof window.syncStoreToSupabase === 'function') {
      Promise.resolve().then(() => window.syncStoreToSupabase(store)).catch(() => {});
    }
    if (typeof showToast === 'function') {
      showToast(`تم تفعيل (${plan.title}) للمتجر ${store.name} ✅`);
    }
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  window.adminRevokeStoreVerification = function(storeId) {
    if (typeof state === 'undefined' || !state || !Array.isArray(state.stores)) return;
    const targetId = storeId || (document.getElementById('adminVerifyStoreSelect')?.value || '').trim();
    const store = state.stores.find(s => s && s.id === targetId);
    if (!store) return;

    store.verification = {
      verified: false,
      planId: '',
      planLabel: '',
      verifiedAt: null,
      expiresAt: null
    };

    if (typeof saveState === 'function') saveState();
    if (typeof window.syncStoreToSupabase === 'function') {
      Promise.resolve().then(() => window.syncStoreToSupabase(store)).catch(() => {});
    }
    if (typeof showToast === 'function') {
      showToast(`تم إلغاء توثيق المتجر ${store.name}`);
    }
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  const _origRenderAdminDashboard = typeof window.renderAdminDashboard === 'function' ? window.renderAdminDashboard : null;
  if (_origRenderAdminDashboard) {
    window.renderAdminDashboard = function() {
      const baseHtml = _origRenderAdminDashboard.apply(this, arguments);
      const stores = (typeof state !== 'undefined' && state && Array.isArray(state.stores)) ? state.stores : [];
      const plans = (typeof VERIFICATION_PLANS !== 'undefined' && Array.isArray(VERIFICATION_PLANS)) ? VERIFICATION_PLANS : [];

      const storeOptsHtml = stores.map(s => {
        const st = typeof getStoreVerificationStatus === 'function' ? getStoreVerificationStatus(s) : { active: false };
        const statusTag = st.active ? ` [موثق: ${st.planLabel}]` : ' [غير موثق]';
        return `<option value="${String(s.id).replace(/"/g, '&quot;')}">${s.name}${statusTag}</option>`;
      }).join('');

      const planOptsHtml = plans.map(p => (
        `<option value="${p.id}">${p.title} — ${Number(p.priceYER || 0).toLocaleString('ar-YE')} ريال (${p.durationLabel || ''})</option>`
      )).join('');

      const activeStoresSummaryHtml = stores.map(s => {
        const st = typeof getStoreVerificationStatus === 'function' ? getStoreVerificationStatus(s) : { active: false };
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--primary-light);flex-wrap:wrap;">
            <div>
              <strong>${s.name}</strong>
              <div style="font-size:12px;color:var(--text-muted);">
                ${st.active
                  ? `الباقة: <strong style="color:var(--primary);">${st.planLabel}</strong>${st.expiresAt ? ` • ينتهي: ${st.expiresAt}` : ''}`
                  : 'غير موثق حالياً'}
              </div>
            </div>
            ${st.active
              ? `<button type="button" class="btn btn-outline" onclick="adminRevokeStoreVerification('${s.id}')">إلغاء التوثيق</button>`
              : ''}
          </div>
        `;
      }).join('');

      const verifyAdminPanel = `
        <div class="panel" id="adminVerificationPlansPanel">
          <h3 style="margin-bottom:10px;">🏅 تحديد وتفعيل باقات التوثيق للمتاجر</h3>
          <div class="form-group">
            <label for="adminVerifyStoreSelect">اختر المتجر / صاحب المشروع</label>
            <select id="adminVerifyStoreSelect" class="form-control">
              ${storeOptsHtml}
            </select>
          </div>
          <div class="form-group">
            <label for="adminVerifyPlanSelect">اختر نوع باقة التوثيق</label>
            <select id="adminVerifyPlanSelect" class="form-control">
              ${planOptsHtml}
            </select>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" style="flex:1;" onclick="adminActivateSelectedVerificationPlan()">تفعيل الباقة المحددة</button>
            <button type="button" class="btn btn-outline" onclick="adminRevokeStoreVerification()">إلغاء التوثيق</button>
          </div>
          <div style="margin-top:12px;">
            ${activeStoresSummaryHtml}
          </div>
        </div>
      `;

      return baseHtml + verifyAdminPanel;
    };
  }
})();


// === Verification Request Sync Queue for Admin Approval ===
(function initVerificationRequestsAdminSync() {
  if (typeof state !== 'undefined' && state && !Array.isArray(state.verificationRequests)) {
    state.verificationRequests = [];
  }

  window.recordVerificationRequest = async function(store, plan) {
    if (!store || !plan) return;
    if (typeof state !== 'undefined' && state && !Array.isArray(state.verificationRequests)) {
      state.verificationRequests = [];
    }
    const reqObj = {
      id: 'vreq_' + store.id + '_' + plan.id,
      storeId: store.id,
      storeName: store.name || '',
      ownerName: store.ownerName || store.sellerName || store.name || '',
      planId: plan.id,
      planTitle: plan.title,
      priceYER: Number(plan.priceYER || 0),
      durationLabel: plan.durationLabel || '',
      status: 'pending',
      updatedAt: new Date().toISOString()
    };

    if (typeof state !== 'undefined' && state) {
      state.verificationRequests = [
        reqObj,
        ...(state.verificationRequests || []).filter(r => r && r.storeId !== store.id)
      ];
      if (typeof saveState === 'function') saveState();
    }

    if (window.supabaseClient) {
      try {
        await window.supabaseClient
          .from('verification_requests')
          .upsert({
            id: reqObj.id,
            store_id: reqObj.storeId,
            store_name: reqObj.storeName,
            owner_name: reqObj.ownerName,
            plan_id: reqObj.planId,
            plan_title: reqObj.planTitle,
            price_yer: reqObj.priceYER,
            duration_label: reqObj.durationLabel,
            status: reqObj.status,
            updated_at: reqObj.updatedAt
          }, { onConflict: 'id' });
      } catch (_) {}
    }
  };

  window.loadVerificationRequestsFromSupabase = async function() {
    if (!window.supabaseClient || typeof state === 'undefined' || !state) return;
    try {
      const { data, error } = await window.supabaseClient
        .from('verification_requests')
        .select('*')
        .order('updated_at', { ascending: false });
      if (error || !Array.isArray(data)) return;
      if (!Array.isArray(state.verificationRequests)) state.verificationRequests = [];
      const map = new Map();
      state.verificationRequests.forEach(r => { if (r && r.storeId) map.set(r.storeId, r); });
      data.forEach(row => {
        if (!row || !row.store_id) return;
        map.set(row.store_id, {
          id: row.id || ('vreq_' + row.store_id),
          storeId: row.store_id,
          storeName: row.store_name || '',
          ownerName: row.owner_name || '',
          planId: row.plan_id || 'weekly',
          planTitle: row.plan_title || '',
          priceYER: Number(row.price_yer || 0),
          durationLabel: row.duration_label || '',
          status: row.status || 'pending',
          updatedAt: row.updated_at || new Date().toISOString()
        });
      });
      state.verificationRequests = Array.from(map.values());
    } catch (_) {}
  };

  const _origSelectVerifyPlan = typeof window.selectVerifyPlanCard === 'function' ? window.selectVerifyPlanCard : null;
  if (_origSelectVerifyPlan) {
    window.selectVerifyPlanCard = function(planId) {
      const res = _origSelectVerifyPlan.apply(this, arguments);
      const plans = (typeof VERIFICATION_PLANS !== 'undefined' && Array.isArray(VERIFICATION_PLANS)) ? VERIFICATION_PLANS : [];
      const plan = plans.find(p => p.id === planId);
      const stores = (typeof state !== 'undefined' && state && Array.isArray(state.stores)) ? state.stores : [];
      const activeStore = stores.find(s => s && s.id === state.activeSellerStoreId) || stores[0];
      if (activeStore && plan && typeof window.recordVerificationRequest === 'function') {
        Promise.resolve().then(() => window.recordVerificationRequest(activeStore, plan)).catch(() => {});
      }
      return res;
    };
  }

  const _origContactSupport = typeof window.contactSupportForVerification === 'function' ? window.contactSupportForVerification : null;
  if (_origContactSupport) {
    window.contactSupportForVerification = function(storeId) {
      const stores = (typeof state !== 'undefined' && state && Array.isArray(state.stores)) ? state.stores : [];
      const store = stores.find(s => s && s.id === storeId) || stores[0];
      const plans = (typeof VERIFICATION_PLANS !== 'undefined' && Array.isArray(VERIFICATION_PLANS)) ? VERIFICATION_PLANS : [];
      const plan = plans.find(p => p.id === (typeof pendingSelectedVerifyPlan !== 'undefined' ? pendingSelectedVerifyPlan : 'weekly')) || plans[0];
      if (store && plan && typeof window.recordVerificationRequest === 'function') {
        Promise.resolve().then(() => window.recordVerificationRequest(store, plan)).catch(() => {});
      }
      return _origContactSupport.apply(this, arguments);
    };
  }

  window.adminApproveVerificationRequest = function(storeId, planId) {
    const selStore = document.getElementById('adminVerifyStoreSelect');
    const selPlan = document.getElementById('adminVerifyPlanSelect');
    if (selStore && storeId) selStore.value = storeId;
    if (selPlan && planId) selPlan.value = planId;
    if (typeof window.adminActivateSelectedVerificationPlan === 'function') {
      window.adminActivateSelectedVerificationPlan();
    }
    if (typeof state !== 'undefined' && state && Array.isArray(state.verificationRequests)) {
      state.verificationRequests = state.verificationRequests.map(r => (
        r && r.storeId === storeId ? Object.assign({}, r, { status: 'approved' }) : r
      ));
      if (typeof saveState === 'function') saveState();
      if (window.supabaseClient) {
        Promise.resolve().then(() => (
          window.supabaseClient
            .from('verification_requests')
            .update({ status: 'approved', updated_at: new Date().toISOString() })
            .eq('store_id', storeId)
        )).catch(() => {});
      }
    }
  };

  const _origRenderAdminDashboard = typeof window.renderAdminDashboard === 'function' ? window.renderAdminDashboard : null;
  if (_origRenderAdminDashboard) {
    window.renderAdminDashboard = function() {
      const html = _origRenderAdminDashboard.apply(this, arguments);
      const reqs = (typeof state !== 'undefined' && state && Array.isArray(state.verificationRequests))
        ? state.verificationRequests.filter(r => r && r.status !== 'approved')
        : [];
      if (reqs.length === 0) return html;

      const reqsBoxHtml = `
        <div class="panel" id="adminPendingVerifyRequestsPanel" style="margin-top:12px;">
          <h3 style="margin-bottom:8px;">📩 طلبات توثيق بانتظار المزامنة والتفعيل (${reqs.length})</h3>
          ${reqs.map(r => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--primary-light);flex-wrap:wrap;">
              <div>
                <strong>${r.storeName || r.storeId}</strong> ${r.ownerName ? '• ' + r.ownerName : ''}
                <div style="font-size:12px;color:var(--primary);font-weight:700;">${r.planTitle} — ${Number(r.priceYER || 0).toLocaleString('ar-YE')} ريال</div>
              </div>
              <button type="button" class="btn btn-primary" onclick="adminApproveVerificationRequest('${r.storeId}','${r.planId}')">تفعيل التوثيق</button>
            </div>
          `).join('')}
        </div>
      `;
      return html + reqsBoxHtml;
    };
  }

  setTimeout(() => {
    if (typeof window.loadVerificationRequestsFromSupabase === 'function') {
      window.loadVerificationRequestsFromSupabase().then(() => {
        if (typeof saveState === 'function') saveState();
      }).catch(() => {});
    }
  }, 650);
})();


// === Permanent Store Deletion Guarantee (Never Returns on Sync or Reload) ===
(function initPermanentStoreDeletionGuarantee() {
  const DELETED_STORES_LS_KEY = 'mashrooi_permanently_deleted_store_ids_v92';

  function getBlockedStoreIds() {
    const out = new Set();
    try {
      const raw = localStorage.getItem(DELETED_STORES_LS_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) arr.forEach(id => { if (id) out.add(String(id)); });
      }
    } catch (_) {}
    if (typeof state !== 'undefined' && state && Array.isArray(state.deletedStoreIds)) {
      state.deletedStoreIds.forEach(id => { if (id) out.add(String(id)); });
    }
    return out;
  }

  function markStoreBlockedLocally(storeId) {
    if (!storeId) return;
    const idStr = String(storeId);
    const set = getBlockedStoreIds();
    set.add(idStr);
    try {
      localStorage.setItem(DELETED_STORES_LS_KEY, JSON.stringify(Array.from(set)));
    } catch (_) {}
    if (typeof state !== 'undefined' && state) {
      state.deletedStoreIds = Array.from(set);
    }
  }

  function purgeStoreFromStateAndStorage(storeId) {
    if (!storeId) return;
    const idStr = String(storeId);
    markStoreBlockedLocally(idStr);

    if (typeof state !== 'undefined' && state) {
      if (Array.isArray(state.stores)) {
        state.stores = state.stores.filter(s => s && String(s.id) !== idStr);
      }
      if (Array.isArray(state.products)) {
        state.products = state.products.filter(p => p && String(p.storeId || p.store_id || '') !== idStr);
      }
      if (Array.isArray(state.orders)) {
        state.orders = state.orders.filter(o => o && String(o.storeId || o.store_id || '') !== idStr);
      }
      if (Array.isArray(state.adminOffers)) {
        state.adminOffers = state.adminOffers.filter(o => o && String(o.storeId || o.store_id || '') !== idStr);
      }
      if (Array.isArray(state.verificationRequests)) {
        state.verificationRequests = state.verificationRequests.filter(r => r && String(r.storeId || r.store_id || '') !== idStr);
      }
      if (Array.isArray(state.sellerAccounts)) {
        state.sellerAccounts = state.sellerAccounts.filter(a => a && String(a.storeId || a.store_id || '') !== idStr);
      }
      if (state.activeSellerStoreId && String(state.activeSellerStoreId) === idStr) {
        state.activeSellerStoreId = (state.stores && state.stores[0] && state.stores[0].id) || '';
      }
    }

    // Also scrub deleted store from persisted localStorage snapshots if present
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === DELETED_STORES_LS_KEY) continue;
        const val = localStorage.getItem(k);
        if (!val || val.indexOf(idStr) === -1) continue;
        try {
          const parsed = JSON.parse(val);
          let changed = false;
          if (parsed && Array.isArray(parsed.stores)) {
            const nextStores = parsed.stores.filter(s => s && String(s.id) !== idStr);
            if (nextStores.length !== parsed.stores.length) { parsed.stores = nextStores; changed = true; }
          }
          if (parsed && Array.isArray(parsed.products)) {
            const nextProds = parsed.products.filter(p => p && String(p.storeId || p.store_id || '') !== idStr);
            if (nextProds.length !== parsed.products.length) { parsed.products = nextProds; changed = true; }
          }
          if (changed) localStorage.setItem(k, JSON.stringify(parsed));
        } catch (_) {}
      }
    } catch (_) {}
  }

  async function purgeStoreFromSupabase(storeId) {
    if (!storeId || !window.supabaseClient) return;
    const idStr = String(storeId);
    try {
      await window.supabaseClient.from('deleted_stores').upsert({
        store_id: idStr,
        deleted_at: new Date().toISOString()
      }, { onConflict: 'store_id' });
    } catch (_) {}
    try {
      await window.supabaseClient.from('products').delete().eq('store_id', idStr);
    } catch (_) {}
    try {
      await window.supabaseClient.from('admin_offers').delete().eq('store_id', idStr);
    } catch (_) {}
    try {
      await window.supabaseClient.from('stores').delete().eq('id', idStr);
    } catch (_) {}
  }

  function pruneBlockedStoresFromState() {
    const blocked = getBlockedStoreIds();
    if (blocked.size === 0 || typeof state === 'undefined' || !state) return;
    if (Array.isArray(state.stores)) {
      state.stores = state.stores.filter(s => s && !blocked.has(String(s.id)));
    }
    if (Array.isArray(state.products)) {
      state.products = state.products.filter(p => p && !blocked.has(String(p.storeId || p.store_id || '')));
    }
    if (Array.isArray(state.adminOffers)) {
      state.adminOffers = state.adminOffers.filter(o => o && !blocked.has(String(o.storeId || o.store_id || '')));
    }
  }

  // Hook into any store deletion function
  for (const fnName of ['deleteStorePermanently', 'deleteStore', 'adminDeleteStore']) {
    const orig = typeof window[fnName] === 'function' ? window[fnName] : null;
    if (orig) {
      window[fnName] = async function(storeId) {
        purgeStoreFromStateAndStorage(storeId);
        if (typeof saveState === 'function') saveState();
        await purgeStoreFromSupabase(storeId);
        const res = await orig.apply(this, arguments);
        purgeStoreFromStateAndStorage(storeId);
        if (typeof saveState === 'function') saveState();
        if (typeof renderCurrentPage === 'function') renderCurrentPage();
        return res;
      };
    }
  }

  // Ensure pullFullCloudSnapshotV58 never resurrects deleted stores
  const _origPull = typeof window.pullFullCloudSnapshotV58 === 'function' ? window.pullFullCloudSnapshotV58 : null;
  if (_origPull) {
    window.pullFullCloudSnapshotV58 = async function() {
      const res = await _origPull.apply(this, arguments);
      pruneBlockedStoresFromState();
      if (typeof saveState === 'function') saveState();
      return res;
    };
  }

  // Periodically ensure blocked stores stay purged after background syncs
  setInterval(() => {
    pruneBlockedStoresFromState();
  }, 1500);
})();
