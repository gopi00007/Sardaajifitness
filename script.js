const inventory = [
  {
    id: 'ST-109',
    name: 'Champagne Maestro Tuxedo',
    type: 'suit',
    collection: 'Gala Evenings',
    quantity: 3,
    price: 1840,
    lastRestock: '2024-03-18',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    description: 'Single-breasted silk tuxedo in champagne gold with hand-embroidered lapels.',
    specs: {
      fabric: '70% wool, 30% silk',
      fit: 'Tailored',
      sizes: '36, 38, 40, 42',
      accessories: 'Velvet bow tie, cufflinks'
    },
    care: 'Steam only. Store on padded hanger with suit cover.',
    notes: ['Alteration required for size 42 sleeves.', 'Matching waistcoat in storage bay C.']
  },
  {
    id: 'ST-203',
    name: 'Midnight Sherwani',
    type: 'suit',
    collection: 'Royal Heritage',
    quantity: 7,
    price: 1420,
    lastRestock: '2024-02-02',
    image: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80',
    description: 'Nehru-collared sherwani with antique zari motifs and velvet trim.',
    specs: {
      fabric: 'Handwoven brocade',
      fit: 'Traditional',
      sizes: '38, 40, 42, 44, 46',
      accessories: 'Matching stole, turban pin'
    },
    care: 'Dry clean only. Brush embroidery gently after each trial.',
    notes: ['Keep cufflinks stocked.', 'Pair with Ivory Regal Mojari (FT-18).']
  },
  {
    id: 'ST-305',
    name: 'Ivory Maestro Dinner Jacket',
    type: 'suit',
    collection: 'White Tie Club',
    quantity: 2,
    price: 1980,
    lastRestock: '2024-04-28',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    description: 'Peak lapel dinner jacket in Italian ivory wool with satin detailing.',
    specs: {
      fabric: 'Super 150s wool',
      fit: 'Modern slim',
      sizes: '38, 40, 42',
      accessories: 'Mother-of-pearl studs'
    },
    care: 'Use garment steamer; avoid lint rollers on satin lapels.',
    notes: ['Inventory tag missing — replace after dry cleaning.', 'Reserve for ambassador fittings.']
  },
  {
    id: 'JWL-221',
    name: 'Emerald Rajputi Parure',
    type: 'jewellery',
    collection: 'Heirloom Vault',
    quantity: 1,
    price: 6280,
    lastRestock: '2023-12-12',
    image: 'https://images.unsplash.com/photo-1516632664305-eda5cdcb5211?auto=format&fit=crop&w=900&q=80',
    description: 'Necklace, earrings, and passa crafted in 22k gold studded with Colombian emeralds.',
    specs: {
      materials: '22k gold, Colombian emeralds',
      weight: '150g',
      provenance: 'Jaipur artisans',
      certification: 'IGI certified stones'
    },
    care: 'Inspect emerald settings after every appointment. Store in humidity-controlled vault.',
    notes: ['Loaned only for accompanied shoots.', 'Insurance appraisal updated Q1 2024.']
  },
  {
    id: 'JWL-318',
    name: 'Pearl Chandbali Cascade',
    type: 'jewellery',
    collection: 'Celestial',
    quantity: 4,
    price: 980,
    lastRestock: '2024-03-02',
    image: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&w=900&q=80',
    description: 'Layered pearl chandbalis with uncut polki diamonds and rose gold plating.',
    specs: {
      materials: 'Polki diamonds, freshwater pearls',
      weight: '48g',
      back: 'Secure screw backs',
      origin: 'Kolkata atelier'
    },
    care: 'Avoid perfume contact. Wipe with microfiber cloth after each trial.',
    notes: ['Popular for destination weddings — flag for replenishment when quantity hits 2.']
  },
  {
    id: 'JWL-502',
    name: 'Dynasty Cufflink Quartet',
    type: 'jewellery',
    collection: 'White Tie Club',
    quantity: 10,
    price: 320,
    lastRestock: '2024-05-08',
    image: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3b?auto=format&fit=crop&w=900&q=80',
    description: 'Set of four cufflinks featuring mother-of-pearl inlays and black onyx trim.',
    specs: {
      materials: 'Mother-of-pearl, onyx, sterling silver',
      finish: 'Rhodium plated',
      packaging: 'Velvet travel case',
      origin: 'Milan workshop'
    },
    care: 'Polish with provided cloth; avoid ultrasonic cleaning.',
    notes: ['Bundle with Ivory Maestro Dinner Jacket when upselling.']
  },
  {
    id: 'ST-412',
    name: 'Graphite Bespoke Three-Piece',
    type: 'suit',
    collection: 'Executive Tailoring',
    quantity: 5,
    price: 1620,
    lastRestock: '2024-01-10',
    image: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=900&q=80',
    description: 'Three-piece charcoal suit with tonal jacquard waistcoat and horn buttons.',
    specs: {
      fabric: 'Super 140s merino',
      fit: 'Classic bespoke',
      sizes: '36, 38, 40, 42, 44',
      lining: 'Hand-stitched Bemberg'
    },
    care: 'Rest for 48 hours between wears; brush with horsehair brush.',
    notes: ['Alteration backlog cleared — ready for new bookings.']
  },
  {
    id: 'JWL-608',
    name: 'Aurora Mangalsutra Duo',
    type: 'jewellery',
    collection: 'Gala Evenings',
    quantity: 2,
    price: 2150,
    lastRestock: '2024-04-04',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f92?auto=format&fit=crop&w=900&q=80',
    description: 'Convertible mangalsutra with detachable diamond pendant and pearl strand.',
    specs: {
      materials: '18k gold, diamonds, pearls',
      length: '18" + extender',
      clasp: 'Magnetic',
      origin: 'Mumbai heritage studio'
    },
    care: 'Store flat. Check magnetic clasp alignment monthly.',
    notes: ['Set reminder to restock before festive season.']
  }
];

const heroStatsEl = document.getElementById('heroStats');
const inventoryGrid = document.getElementById('inventory');
const lowStockList = document.getElementById('lowStockList');
const collectionGrid = document.getElementById('collectionGrid');
const searchInput = document.getElementById('search');
const categoryFilter = document.getElementById('categoryFilter');
const collectionFilter = document.getElementById('collectionFilter');
const sortBySelect = document.getElementById('sortBy');
const detailDialog = document.getElementById('detailDialog');
const detailTitle = document.getElementById('detailTitle');
const detailDescription = document.getElementById('detailDescription');
const detailSpecs = document.getElementById('detailSpecs');
const detailCare = document.getElementById('detailCare');
const detailNotes = document.getElementById('detailNotes');
const yearEl = document.getElementById('year');

const inventoryCardTemplate = document.getElementById('inventoryCardTemplate');
const collectionTemplate = document.getElementById('collectionTemplate');

yearEl.textContent = new Date().getFullYear();

const formatCurrency = value => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
}).format(value * 83); // approx conversion to INR for display flair

const formatDate = iso => new Date(iso).toLocaleDateString('en-IN', {
  month: 'short',
  day: 'numeric',
  year: 'numeric'
});

function renderStats() {
  const totalPieces = inventory.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = inventory.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const coutureRatio = inventory.filter(item => item.type === 'jewellery').length / inventory.length;
  const lowStockCount = inventory.filter(item => item.quantity <= 2).length;

  const stats = [
    { title: 'Total pieces', value: totalPieces, subtext: 'Across suits & jewellery' },
    { title: 'Showroom value', value: formatCurrency(totalValue), subtext: 'Retail equivalent' },
    { title: 'Jewellery focus', value: `${Math.round(coutureRatio * 100)}%`, subtext: 'Of catalog is jewellery' },
    { title: 'Alerts', value: lowStockCount, subtext: 'Items nearing reserve levels' }
  ];

  heroStatsEl.innerHTML = '';
  stats.forEach(stat => {
    const statCard = document.createElement('div');
    statCard.className = 'stat-card';
    statCard.innerHTML = `
      <h3>${stat.title}</h3>
      <strong>${stat.value}</strong>
      <span>${stat.subtext}</span>
    `;
    heroStatsEl.appendChild(statCard);
  });
}

function buildCollectionOptions() {
  const collections = Array.from(new Set(inventory.map(item => item.collection)));
  collectionFilter.innerHTML = '<option value="all">All collections</option>' +
    collections.map(col => `<option value="${col}">${col}</option>`).join('');
}

function getFilteredInventory() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const collection = collectionFilter.value;
  const sortBy = sortBySelect.value;

  let items = inventory.filter(item => {
    const matchesSearch = !searchTerm || [
      item.name,
      item.id,
      item.collection
    ].some(text => text.toLowerCase().includes(searchTerm));

    const matchesCategory = category === 'all' || item.type === category;
    const matchesCollection = collection === 'all' || item.collection === collection;

    return matchesSearch && matchesCategory && matchesCollection;
  });

  items = [...items];
  switch (sortBy) {
    case 'quantity':
      items.sort((a, b) => a.quantity - b.quantity);
      break;
    case 'value':
      items.sort((a, b) => (b.price * b.quantity) - (a.price * a.quantity));
      break;
    default: // newest
      items.sort((a, b) => new Date(b.lastRestock) - new Date(a.lastRestock));
  }

  return items;
}

function renderInventory() {
  const items = getFilteredInventory();
  inventoryGrid.innerHTML = '';

  if (items.length === 0) {
    inventoryGrid.innerHTML = '<p>No pieces found. Adjust filters to reveal more of the collection.</p>';
    return;
  }

  items.forEach(item => {
    const card = inventoryCardTemplate.content.firstElementChild.cloneNode(true);
    card.dataset.type = item.type;
    const imageEl = card.querySelector('.inventory-card__image');
    imageEl.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.4)), url(${item.image})`;

    card.querySelector('.chip').textContent = item.id;
    card.querySelector('.inventory-card__title').textContent = item.name;
    card.querySelector('.inventory-card__meta').textContent = `${item.collection} • Restocked ${formatDate(item.lastRestock)}`;

    const stats = card.querySelector('.inventory-card__stats');
    stats.innerHTML = `
      <div>
        <dt>Quantity</dt>
        <dd>${item.quantity}</dd>
      </div>
      <div>
        <dt>Value</dt>
        <dd>${formatCurrency(item.price)}</dd>
      </div>
      <div>
        <dt>Category</dt>
        <dd>${item.type === 'suit' ? 'Suiting' : 'Jewellery'}</dd>
      </div>
      <div>
        <dt>Status</dt>
        <dd>${item.quantity <= 2 ? 'Reserve' : 'Available'}</dd>
      </div>
    `;

    card.querySelector('.inventory-card__action').addEventListener('click', () => openDetail(item));
    inventoryGrid.appendChild(card);
  });
}

function renderCollections() {
  const groups = inventory.reduce((acc, item) => {
    acc[item.collection] = acc[item.collection] || [];
    acc[item.collection].push(item);
    return acc;
  }, {});

  collectionGrid.innerHTML = '';
  Object.entries(groups).forEach(([collection, items]) => {
    const card = collectionTemplate.content.firstElementChild.cloneNode(true);
    card.querySelector('h4').textContent = collection;
    card.querySelector('.collection-card__desc').textContent = `${items.length} curated ${items.length > 1 ? 'pieces' : 'piece'} available`;
    const list = card.querySelector('.collection-card__items');
    list.innerHTML = items.map(item => `<span class="collection-chip">${item.name}</span>`).join('');
    collectionGrid.appendChild(card);
  });
}

function renderLowStock() {
  const alerts = inventory.filter(item => item.quantity <= 2);
  lowStockList.innerHTML = '';
  if (alerts.length === 0) {
    lowStockList.innerHTML = '<li>All inventory above reserve threshold.</li>';
    return;
  }

  alerts.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${item.name}</strong>
      <span>${item.quantity} piece${item.quantity === 1 ? '' : 's'} left • Restocked ${formatDate(item.lastRestock)}</span>
    `;
    lowStockList.appendChild(li);
  });
}

function openDetail(item) {
  detailTitle.textContent = `${item.name} (${item.id})`;
  detailDescription.textContent = item.description;
  detailCare.textContent = item.care;

  detailSpecs.innerHTML = '';
  Object.entries(item.specs).forEach(([key, value]) => {
    const dt = document.createElement('dt');
    dt.textContent = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
    const dd = document.createElement('dd');
    dd.textContent = value;
    detailSpecs.append(dt, dd);
  });

  detailNotes.innerHTML = '';
  item.notes.forEach(note => {
    const li = document.createElement('li');
    li.textContent = note;
    detailNotes.appendChild(li);
  });

  if (typeof detailDialog.showModal === 'function') {
    detailDialog.showModal();
  } else {
    alert(`${item.name}\n\n${item.description}`);
  }
}

function exportSnapshot() {
  const data = getFilteredInventory();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `maison-sardaarji-inventory-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function addSample() {
  alert('Use the atelier tablet app to add new couture samples. This dashboard is read-only.');
}

renderStats();
buildCollectionOptions();
renderInventory();
renderCollections();
renderLowStock();

searchInput.addEventListener('input', renderInventory);
categoryFilter.addEventListener('change', renderInventory);
collectionFilter.addEventListener('change', renderInventory);
sortBySelect.addEventListener('change', renderInventory);

document.getElementById('btnExport').addEventListener('click', exportSnapshot);
document.getElementById('btnAddSample').addEventListener('click', addSample);

if (detailDialog) {
  detailDialog.addEventListener('cancel', event => {
    event.preventDefault();
    detailDialog.close();
  });
}
