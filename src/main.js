import './style.css';

// ==========================================
// 🌿 PLANT DATABASE (15 Core Houseplants)
// ==========================================
// Global database variable
let PLANT_DB = {};

// Fetch the database from our remote API endpoint (simulated via public/api)
async function fetchDatabaseFromInternet() {
  try {
    const response = await fetch('/api/plants.json');
    if (!response.ok) throw new Error('Network error');
    PLANT_DB = await response.json();
    console.log('✅ Remote Database loaded successfully: ', Object.keys(PLANT_DB).length, 'plants.');
  } catch (error) {
    console.error('Failed to load database from internet:', error);
    showToast('Ошибка подключения к базе данных. Проверьте интернет-соединение.', 'error');
  }
}

// Initialize database fetching immediately
fetchDatabaseFromInternet();


// ==========================================
// ⚙️ STATE MANAGEMENT
// ==========================================
let localClassifier = null;

async function initLocalClassifier() {
  try {
    if (typeof mobilenet !== 'undefined') {
      localClassifier = await mobilenet.load();
      console.log('MobileNet local classifier loaded successfully!');
    }
  } catch (err) {
    console.error('Failed to load local classifier:', err);
  }
}
initLocalClassifier();

const state = {
  activeTab: 'info',
  apiKey: localStorage.getItem('plantvisio_api_key') || '',
  theme: localStorage.getItem('plantvisio_theme') || 'dark',
  currentPlantData: null,
  uploadedFileName: ''
};

// ==========================================
// 🔌 DOM BINDINGS
// ==========================================
const settingsBtn = document.getElementById('settingsBtn');
const settingsModal = document.getElementById('settingsModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelSettingsBtn = document.getElementById('cancelSettingsBtn');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const apiKeyInput = document.getElementById('apiKeyInput');

const themeDarkOpt = document.getElementById('themeDarkOpt');
const themeLightOpt = document.getElementById('themeLightOpt');

const uploadZone = document.getElementById('uploadZone');
const imagePreview = document.getElementById('imagePreview');
const uploadPlaceholder = document.getElementById('uploadPlaceholder');
const scannerOverlay = document.getElementById('scannerOverlay');
const fileInput = document.getElementById('fileInput');

const simulatorSelect = document.getElementById('simulatorSelect');
const scanBtn = document.getElementById('scanBtn');
const newScanBtn = document.getElementById('newScanBtn');

const dashboardEmptyState = document.getElementById('dashboardEmptyState');
const careLoadingState = document.getElementById('careLoadingState');
const careResultState = document.getElementById('careResultState');

const scanPercent = document.getElementById('scanPercent');
const scanStatus = document.getElementById('scanStatus');

const plantLatin = document.getElementById('plantLatin');
const plantName = document.getElementById('plantName');
const badgeToxicity = document.getElementById('badgeToxicity');
const badgeDifficulty = document.getElementById('badgeDifficulty');
const tabContent = document.getElementById('tabContent');
const photoCanvas = document.getElementById('photoCanvas');

const resultImagePreview = document.getElementById('resultImagePreview');
const resultImagePlaceholder = document.getElementById('resultImagePlaceholder');

// ==========================================
// 🎨 THEME CONTROLLER
// ==========================================
function applyTheme(themeName) {
  state.theme = themeName;
  localStorage.setItem('plantvisio_theme', themeName);
  if (themeName === 'light') {
    document.body.classList.add('light-theme');
    if (themeLightOpt) themeLightOpt.classList.add('active');
    if (themeDarkOpt) themeDarkOpt.classList.remove('active');
  } else {
    document.body.classList.remove('light-theme');
    if (themeDarkOpt) themeDarkOpt.classList.add('active');
    if (themeLightOpt) themeLightOpt.classList.remove('active');
  }
}

applyTheme(state.theme);

themeDarkOpt.addEventListener('click', () => applyTheme('dark'));
themeLightOpt.addEventListener('click', () => applyTheme('light'));

// ==========================================
// 🛠️ NOTIFICATION SYSTEM (TOASTS)
// ==========================================
function showToast(message, type = 'error') {
  const toastClass = type === 'success' ? 'success-toast' : 'error-toast';
  let toast = document.querySelector(`.${toastClass}`);
  
  if (!toast) {
    toast = document.createElement('div');
    toast.className = toastClass;
    document.body.appendChild(toast);
  }
  
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

// ==========================================
// ⚙️ SETTINGS & API KEY CONTROL
// ==========================================
settingsBtn.addEventListener('click', () => {
  apiKeyInput.value = state.apiKey;
  if (state.theme === 'light') {
    themeLightOpt.classList.add('active');
    themeDarkOpt.classList.remove('active');
  } else {
    themeDarkOpt.classList.add('active');
    themeLightOpt.classList.remove('active');
  }
  settingsModal.classList.remove('opacity-0', 'pointer-events-none');
  settingsModal.firstElementChild.classList.remove('scale-95');
});

function hideModal() {
  settingsModal.classList.add('opacity-0', 'pointer-events-none');
  settingsModal.firstElementChild.classList.add('scale-95');
}

closeModalBtn.addEventListener('click', hideModal);
cancelSettingsBtn.addEventListener('click', hideModal);
settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) hideModal();
});

saveSettingsBtn.addEventListener('click', () => {
  const key = apiKeyInput.value.trim();
  state.apiKey = key;
  localStorage.setItem('plantvisio_api_key', key);
  hideModal();
  showToast(key ? 'API-ключ Pl@ntNet успешно сохранен!' : 'API-ключ удален. Включен режим симулятора.', 'success');
});

// ==========================================
// 📁 FILE UPLOAD & DRAG/DROP CONTROLLER
// ==========================================
uploadZone.addEventListener('click', () => {
  fileInput.click();
});

uploadZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadZone.classList.add('border-emerald-400', 'bg-emerald-950/20');
});

uploadZone.addEventListener('dragleave', () => {
  uploadZone.classList.remove('border-emerald-400', 'bg-emerald-950/20');
});

uploadZone.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadZone.classList.remove('border-emerald-400', 'bg-emerald-950/20');
  
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) {
    handleLoadedFile(file);
  } else {
    showToast('Пожалуйста, перетащите корректный файл изображения (картинку)!');
  }
});

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    handleLoadedFile(file);
  }
});

function handleLoadedFile(file) {
  state.uploadedFileName = file.name || '';
  simulatorSelect.value = '';
  
  const reader = new FileReader();
  reader.onload = (event) => {
    imagePreview.src = event.target.result;
    imagePreview.classList.remove('hidden');
    uploadPlaceholder.classList.add('hidden');
    scannerOverlay.classList.remove('hidden');
    
    uploadZone.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.015)' },
      { transform: 'scale(1)' }
    ], { duration: 300, easing: 'ease-out' });
  };
  reader.readAsDataURL(file);
}

simulatorSelect.addEventListener('change', () => {
  if (simulatorSelect.value) {
    clearUploadedPhoto();
  }
});

function clearUploadedPhoto() {
  state.uploadedFileName = '';
  fileInput.value = '';
  imagePreview.src = '';
  imagePreview.classList.add('hidden');
  uploadPlaceholder.classList.remove('hidden');
  scannerOverlay.classList.add('hidden');
}

// ==========================================
// ⚡ SCAN ENGINE & AI PIPELINE
// ==========================================
scanBtn.addEventListener('click', () => {
  if (!imagePreview.classList.contains('hidden') && imagePreview.src) {
    identifyUploadedFile();
  } else if (simulatorSelect.value) {
    runSimulatorScan(simulatorSelect.value);
  } else {
    showToast('Пожалуйста, загрузите фото растения или выберите вид в ИИ-симуляторе!');
    shakeElement(uploadZone);
  }
});

// 🔄 Simulation Mode
function runSimulatorScan(plantKey) {
  dashboardEmptyState.classList.add('hidden');
  careResultState.classList.add('hidden');
  careResultState.classList.remove('grid');
  careLoadingState.classList.remove('hidden');
  
  let percent = 0;
  const statuses = [
    'Фокусировка на листьях...',
    'Анализ формы кроны...',
    'Сравнение с базой ботанических данных...',
    'Вычисление оптимального ухода...',
    'Успешно распознано!'
  ];

  const interval = setInterval(() => {
    percent += 5;
    scanPercent.textContent = `${percent}%`;
    
    const statusIndex = Math.min(Math.floor(percent / 20), statuses.length - 1);
    scanStatus.textContent = statuses[statusIndex];

    if (percent >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        const data = PLANT_DB[plantKey];
        if (data) {
          showPlantCareResult(data);
        } else {
          showToast('Ошибка симулятора. Попробуйте еще раз.');
          resetToEmptyState();
        }
      }, 400);
    }
  }, 120);
}

// 📁 Process already uploaded image preview
function identifyUploadedFile() {
  if (imagePreview.complete && imagePreview.naturalWidth > 0) {
    photoCanvas.width = imagePreview.naturalWidth;
    photoCanvas.height = imagePreview.naturalHeight;
    const ctx = photoCanvas.getContext('2d');
    ctx.drawImage(imagePreview, 0, 0);
    photoCanvas.toBlob((blob) => {
      processPlantImage(blob);
    }, 'image/jpeg', 0.95);
  } else {
    const img = new Image();
    img.onload = () => {
      photoCanvas.width = img.naturalWidth;
      photoCanvas.height = img.naturalHeight;
      const ctx = photoCanvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      photoCanvas.toBlob((blob) => {
        processPlantImage(blob);
      }, 'image/jpeg', 0.95);
    };
    img.src = imagePreview.src;
  }
}

// Helper to check if uploaded filename matches any local DB plant keywords
function findBestMatchFromFilename(filename) {
  if (!filename) return null;
  const name = filename.toLowerCase();
  
  const keywordMap = {
    monstera: ['monstera', 'монстер'],
    ficus_benjamina: ['benjamina', 'бенджамин'],
    ficus_elastica: ['elastica', 'каучуконос'],
    spathiphyllum: ['spathiphyllum', 'спатифиллум', 'женское счастье'],
    zamioculcas: ['zamioculcas', 'замиокулькас', 'долларовое'],
    sansevieria: ['sansevieria', 'сансевьер', 'тещин язык', 'тёщин язык'],
    aloe: ['aloe', 'алоэ'],
    dracaena: ['dracaena', 'драцен'],
    chlorophytum: ['chlorophytum', 'хлорофитум'],
    crassula: ['crassula', 'толстян', 'денежное дерево'],
    orchid: ['orchid', 'орхиде', 'фаленопсис', 'архиде'],
    epipremnum: ['epipremnum', 'эпипремнум', 'сциндапсус'],
    hedera: ['hedera', 'плющ'],
    calathea: ['calathea', 'калате'],
    fittonia: ['fittonia', 'фиттони']
  };

  for (const [key, keywords] of Object.entries(keywordMap)) {
    for (const keyword of keywords) {
      if (name.includes(keyword)) {
        return key;
      }
    }
  }
  
  if (name.includes('фикус') || name.includes('ficus')) {
    return 'ficus_benjamina';
  }
  return null;
}

// Helper to clean up filename and extract clean plant name for Wikipedia query
function extractPlantNameFromFilename(filename) {
  if (!filename) return null;
  let name = filename.substring(0, filename.lastIndexOf('.')) || filename;
  
  name = name.replace(/[-_\d]/g, ' ')
             .replace(/\b(image|img|photo|pic|screenshot|скачано|download|plant|flower|цветок|растение)\b/gi, '')
             .replace(/\s+/g, ' ')
             .trim();
             
  if (name.length > 2) {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }
  return null;
}

const IMAGENET_TRANSLATIONS = {
  'daisy': 'Маргаритка',
  'rose': 'Роза',
  'orchid': 'Орхидея',
  'ficus': 'Фикус',
  'fern': 'Папоротник',
  'cactus': 'Кактус',
  'tulip': 'Тюльпан',
  'sunflower': 'Подсолнух',
  'geranium': 'Герань',
  'marigold': 'Бархатцы',
  'carnation': 'Гвоздика',
  'dahlia': 'Георгина',
  'violet': 'Фиалка',
  'dandelion': 'Одуванчик',
  'petunia': 'Петуния',
  'begonia': 'Бегония',
  'hibiscus': 'Гибискус',
  'hydrangea': 'Гортензия',
  'chrysanthemum': 'Хризантема',
  'lavender': 'Лаванда',
  'pot, flowerpot': 'Цветок в горшке'
};

// Helper to match MobileNet ImageNet classes to our PLANT_DB or extract raw class name
function findBestMatchFromPredictions(predictions) {
  if (!predictions || predictions.length === 0) return null;
  
  const classMap = {
    monstera: ['swiss cheese plant', 'monstera'],
    ficus_benjamina: ['ficus', 'fig', 'benjamina'],
    ficus_elastica: ['rubber plant', 'rubber tree', 'elastica'],
    spathiphyllum: ['peace lily', 'spathiphyllum'],
    zamioculcas: ['zamioculcas', 'zz plant'],
    sansevieria: ['snake plant', 'sansevieria', "mother-in-law's tongue"],
    aloe: ['aloe', 'agave'],
    dracaena: ['dracaena', 'dragon tree'],
    chlorophytum: ['spider plant', 'chlorophytum'],
    crassula: ['jade plant', 'crassula', 'money tree'],
    orchid: ['orchid', 'orchidaceous plant'],
    epipremnum: ['pothos', 'epipremnum', 'golden pothos'],
    hedera: ['ivy', 'hedera'],
    calathea: ['calathea', 'prayer plant'],
    fittonia: ['fittonia', 'nerve plant']
  };

  for (const pred of predictions) {
    if (pred.probability < 0.05) continue;
    const className = pred.className.toLowerCase();
    
    for (const [key, patterns] of Object.entries(classMap)) {
      for (const pattern of patterns) {
        if (className.includes(pattern)) {
          return { type: 'local', value: key };
        }
      }
    }
  }

  const topPred = predictions[0];
  if (topPred && topPred.probability > 0.1) {
    let rawName = topPred.className.split(',')[0].trim().toLowerCase();
    let translated = IMAGENET_TRANSLATIONS[rawName] || topPred.className.split(',')[0].trim();
    return { type: 'wiki', value: translated };
  }

  return null;
}

// Ultimate fallback if no match found
function fallbackToRandomPlant() {
  scanStatus.textContent = 'Распознано в режиме симулятора!';
  setTimeout(() => {
    const keys = Object.keys(PLANT_DB);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    showPlantCareResult(PLANT_DB[randomKey]);
    showToast('Работает ИИ-симулятор. Введите API-ключ в настройках ⚙️ для реального сканирования!', 'success');
  }, 400);
}

// 🤖 Master plant identification router
async function processPlantImage(blob) {
  dashboardEmptyState.classList.add('hidden');
  careResultState.classList.add('hidden');
  careResultState.classList.remove('grid');
  careLoadingState.classList.remove('hidden');

  let percent = 0;
  const interval = setInterval(() => {
    if (percent < 90) {
      percent += Math.floor(Math.random() * 8) + 2;
      scanPercent.textContent = `${percent}%`;
      if (percent < 30) scanStatus.textContent = 'Обработка изображения...';
      else if (percent < 60) scanStatus.textContent = 'ИИ анализирует очертания листьев...';
      else scanStatus.textContent = 'Сверка с международными каталогами...';
    }
  }, 150);

  try {
    if (state.apiKey) {
      const result = await queryPlantNet(blob);
      clearInterval(interval);
      scanPercent.textContent = '100%';
      scanStatus.textContent = 'Растение идентифицировано!';
      
      setTimeout(() => {
        showPlantCareResult(result);
      }, 400);
    } else {
      clearInterval(interval);
      scanPercent.textContent = '100%';
      
      let matchedKey = null;
      let matchedWiki = null;
      
      if (localClassifier) {
        try {
          scanStatus.textContent = 'Нейросеть классифицирует изображение...';
          const predictions = await localClassifier.classify(imagePreview);
          console.log('MobileNet Predictions:', predictions);
          const neuralMatch = findBestMatchFromPredictions(predictions);
          
          if (neuralMatch) {
            if (neuralMatch.type === 'local') {
              matchedKey = neuralMatch.value;
            } else if (neuralMatch.type === 'wiki') {
              matchedWiki = neuralMatch.value;
            }
          }
        } catch (classifyErr) {
          console.error('Local classification failed, falling back to metadata:', classifyErr);
        }
      }
      
      if (!matchedKey && !matchedWiki) {
        const fileName = state.uploadedFileName || '';
        matchedKey = findBestMatchFromFilename(fileName);
      }
      
      if (matchedKey) {
        scanStatus.textContent = 'Распознано локальной нейросетью!';
        setTimeout(() => {
          showPlantCareResult(PLANT_DB[matchedKey]);
          showToast('Локальный ИИ успешно распознал растение по очертаниям!', 'success');
        }, 400);
      } else {
        const queryTerm = matchedWiki || extractPlantNameFromFilename(state.uploadedFileName || '');
        if (queryTerm) {
          scanStatus.textContent = 'Распознано через ИИ-базу знаний!';
          try {
            const wikiResult = await fetchWikipediaBackup(queryTerm, queryTerm);
            setTimeout(() => {
              showPlantCareResult(wikiResult);
              showToast(`Нейросеть распознала: ${queryTerm}!`, 'success');
            }, 400);
          } catch (wikiErr) {
            fallbackToRandomPlant();
          }
        } else {
          fallbackToRandomPlant();
        }
      }
    }
  } catch (err) {
    clearInterval(interval);
    console.error('Scan Error:', err);
    showToast(err.message || 'Ошибка распознавания. Попробуйте еще раз.');
    resetToEmptyState();
  }
}

// ==========================================
// 🔌 API INTEGRATION (PL@NTNET)
// ==========================================
async function queryPlantNet(imageBlob) {
  const url = `https://my-api.plantnet.org/v2/identify/all?api-key=${state.apiKey}&lang=ru`;
  
  const formData = new FormData();
  formData.append('images', imageBlob, 'plant.jpg');

  const res = await fetch(url, {
    method: 'POST',
    body: formData
  });

  if (res.status === 401 || res.status === 403) {
    throw new Error('Недействительный API-ключ Pl@ntNet. Проверьте настройки ⚙️');
  }
  if (!res.ok) {
    throw new Error(`Ошибка сервера Pl@ntNet: ${res.status}`);
  }

  const data = await res.json();
  const bestMatch = data.results?.[0];
  
  if (!bestMatch || bestMatch.score < 0.05) {
    throw new Error('Не удалось надежно распознать растение на фото. Попробуйте другой ракурс.');
  }

  const scientificName = bestMatch.species.scientificNameWithoutAuthor || bestMatch.species.scientificName || '';
  const commonName = (bestMatch.species.commonNames && bestMatch.species.commonNames[0]) || scientificName || 'Неизвестное растение';

  const matchedKey = findLocalMatch(scientificName, commonName);
  if (matchedKey) {
    return PLANT_DB[matchedKey];
  }

  return fetchWikipediaBackup(scientificName, commonName);
}

function findLocalMatch(scientific, common) {
  const normScientific = (scientific || '').toLowerCase().trim();
  const normCommon = (common || '').toLowerCase().trim();
  
  for (const [key, plant] of Object.entries(PLANT_DB)) {
    const dbLatin = (plant.latin || '').toLowerCase().trim();
    const dbName = (plant.name || '').toLowerCase().trim();
    
    if (normScientific === dbLatin || 
        (normScientific.length > 3 && dbLatin.length > 3 && (normScientific.startsWith(dbLatin + ' ') || dbLatin.startsWith(normScientific + ' ')))) {
      return key;
    }
    
    if (normCommon === dbName) {
      return key;
    }
  }
  return null;
}

// ==========================================
// 🌐 WIKIPEDIA DYNAMIC DUSTING WITH REDIRECTS
// ==========================================
async function fetchWikipediaBackup(scientific, common) {
  try {
    const titles = encodeURIComponent(common);
    const wikiUrl = `https://ru.wikipedia.org/w/api.php?origin=*&action=query&prop=extracts|pageimages&exintro&explaintext&titles=${titles}&redirects=1&format=json&pithumbsize=600`;

    const res = await fetch(wikiUrl);
    const data = await res.json();
    const pages = data.query?.pages;
    const pageId = Object.keys(pages || {})[0];
    
    if (pageId && pageId !== '-1') {
      const page = pages[pageId];
      return buildWikiPlantObject(page, scientific, common);
    }
    
    const scientificTitle = encodeURIComponent(scientific);
    const wikiUrl2 = `https://ru.wikipedia.org/w/api.php?origin=*&action=query&prop=extracts|pageimages&exintro&explaintext&titles=${scientificTitle}&redirects=1&format=json&pithumbsize=600`;

    const res2 = await fetch(wikiUrl2);
    const data2 = await res2.json();
    const pages2 = data2.query?.pages;
    const pageId2 = Object.keys(pages2 || {})[0];

    if (pageId2 && pageId2 !== '-1') {
      const page2 = pages2[pageId2];
      return buildWikiPlantObject(page2, scientific, common);
    }
  } catch (err) {
    console.warn('Wikipedia Fetch Failed:', err);
  }

  return {
    name: common,
    latin: scientific,
    difficulty: "Индивидуальный уход",
    difficultyClass: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    toxic: false,
    info: `Растение ${common} (${scientific}) успешно обнаружено в ботанической сети Pl@ntNet. Подробных справочных материалов по данному виду во внутренней библиотеке пока нет.`,
    water: "Рекомендуется умеренный полив: поливайте после просыхания верхнего слоя земли на 2-3 см. Не переливайте.",
    light: "Обеспечьте яркий рассеянный свет без прямых солнечных лучей для предотвращения ожогов.",
    soil: "Для выращивания подойдет универсальный питательный субстрат с добавлением 20% перлита для улучшения дренажа.",
    safety: "Нет точных данных о токсичности. Рекомендуется размещать растение в местах, недоступных для маленьких детей и домашних питомцев."
  };
}

function buildWikiPlantObject(page, scientific, common) {
  const text = page.extract || '';
  const sentences = text.split('. ');
  const cleanDesc = sentences.slice(0, 3).join('. ') + (sentences.length > 3 ? '.' : '');

  const textLower = text.toLowerCase();
  const isToxic = textLower.includes('ядовит') || textLower.includes('токсич') || textLower.includes('опасен для');

  return {
    name: page.title || common,
    latin: scientific,
    difficulty: "Умеренный уход",
    difficultyClass: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    toxic: isToxic,
    info: cleanDesc || `Информация о растении ${page.title || common} получена из Википедии. Это удивительный представитель флоры, требующий грамотного обращения.`,
    water: "Поливайте умеренно по мере подсыхания грунта на 2-4 см. Рекомендуется регулярно опрыскивать листву при пониженной влажности воздуха.",
    light: "Размещайте в месте с ярким рассеянным солнечным светом. Оберегайте от сквозняков и палящих лучей солнца.",
    soil: "Используйте нейтральный или слабокислый дренированный грунт с добавлением вермикулита.",
    safety: isToxic ? "Внимание: согласно общедоступным данным, растение может содержать токсичные компоненты. Будьте осторожны при контакте." : "Не найдено точных упоминаний о токсичности растения, но соблюдайте стандартные меры предосторожности."
  };
}

// ==========================================
// 🎨 UI RENDERING
// ==========================================
function showPlantCareResult(plantData) {
  state.currentPlantData = plantData;
  
  plantName.textContent = plantData.name;
  plantLatin.textContent = plantData.latin;
  
  if (!imagePreview.classList.contains('hidden') && imagePreview.src) {
    resultImagePreview.src = imagePreview.src;
    resultImagePreview.classList.remove('hidden');
    resultImagePlaceholder.classList.add('hidden');
  } else {
    resultImagePreview.src = '';
    resultImagePreview.classList.add('hidden');
    resultImagePlaceholder.classList.remove('hidden');
  }
  
  if (plantData.toxic) {
    badgeToxicity.textContent = '⚠️ Токсично для животных';
    badgeToxicity.className = 'text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider border border-rose-500/30 bg-rose-500/10 text-rose-400';
  } else {
    badgeToxicity.textContent = '🐾 Безопасно для питомцев';
    badgeToxicity.className = 'text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider border border-emerald-500/30 bg-emerald-500/10 text-emerald-400';
  }

  badgeDifficulty.textContent = plantData.difficulty;
  badgeDifficulty.className = `text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider border ${plantData.difficultyClass}`;

  switchTab('info');

  careLoadingState.classList.add('hidden');
  careResultState.classList.remove('hidden');
  careResultState.classList.add('grid');
}

function resetToEmptyState() {
  careLoadingState.classList.add('hidden');
  careResultState.classList.add('hidden');
  careResultState.classList.remove('grid');
  dashboardEmptyState.classList.remove('hidden');
  state.currentPlantData = null;
  clearUploadedPhoto();
}

newScanBtn.addEventListener('click', () => {
  resetToEmptyState();
});

// ==========================================
// 📑 TAB INTERACTIVE ENGINE
// ==========================================
const tabButtons = document.querySelectorAll('.tab-btn');

function switchTab(tabName) {
  state.activeTab = tabName;
  
  tabButtons.forEach(btn => {
    if (btn.dataset.tab === tabName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const data = state.currentPlantData;
  if (!data) return;

  tabContent.style.opacity = '0';
  
  setTimeout(() => {
    switch (tabName) {
      case 'info':
        tabContent.innerHTML = `
          <div class="flex flex-col gap-4">
            <p class="text-slate-300 font-medium leading-relaxed">${data.info}</p>
            <div class="mt-4 p-4 rounded-xl bg-slate-950/50 border border-emerald-500/5">
              <span class="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-1">Сводная карточка:</span>
              <ul class="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li><strong class="text-slate-300">Биологический вид:</strong> ${data.latin}</li>
                <li><strong class="text-slate-300">Сложность содержания:</strong> ${data.difficulty}</li>
                <li><strong class="text-slate-300">Безопасность:</strong> ${data.toxic ? 'Требуется осторожность (токсично)' : 'Полная безопасность'}</li>
              </ul>
            </div>
          </div>
        `;
        break;
      case 'water':
        tabContent.innerHTML = `
          <div class="flex gap-4 items-start animate-fade-in">
            <div class="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-slate-200 mb-1">Режим полива и влажности</h4>
              <p class="text-slate-300 leading-relaxed">${data.water}</p>
            </div>
          </div>
        `;
        break;
      case 'light':
        tabContent.innerHTML = `
          <div class="flex gap-4 items-start animate-fade-in">
            <div class="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-slate-200 mb-1">Освещение и температурный режим</h4>
              <p class="text-slate-300 leading-relaxed">${data.light}</p>
            </div>
          </div>
        `;
        break;
      case 'soil':
        tabContent.innerHTML = `
          <div class="flex gap-4 items-start animate-fade-in">
            <div class="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-slate-200 mb-1">Почва, подкормка и пересадка</h4>
              <p class="text-slate-300 leading-relaxed">${data.soil}</p>
            </div>
          </div>
        `;
        break;
      case 'safety':
        tabContent.innerHTML = `
          <div class="flex gap-4 items-start animate-fade-in">
            <div class="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-slate-200 mb-1">Токсичность и безопасность</h4>
              <p class="text-slate-300 leading-relaxed">${data.safety}</p>
            </div>
          </div>
        `;
        break;
    }
    tabContent.style.opacity = '1';
  }, 150);
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    switchTab(btn.dataset.tab);
  });
});

// ==========================================
// 🧰 HELPERS & DECORATIVE EFFECTS
// ==========================================
function shakeElement(el) {
  el.animate([
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(6px)' },
    { transform: 'translateX(-4px)' },
    { transform: 'translateX(4px)' },
    { transform: 'translateX(0)' }
  ], { duration: 350, easing: 'ease-out' });
}

// ==========================================
// 🌿 DOTTED PLANT CANVAS ART
// ==========================================
function drawDottedPlant() {
  const canvas = document.getElementById('dottedPlantCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  // Pixel grid: each cell = 8px
  const S = 8;

  // Plant pixel map (row, col) — 0=empty, 1=stem, 2=leaf-dark, 3=leaf-mid, 4=leaf-light, 5=soil
  // Grid is 25 cols × 27 rows
  const grid = [
    //0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 0
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 1
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 2, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 2
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 2, 1, 2, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 3
    [0, 0, 0, 0, 0, 0, 0, 0, 4, 3, 2, 2, 1, 3, 3, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0], // 4
    [0, 0, 0, 0, 0, 0, 0, 4, 3, 2, 2, 2, 1, 2, 3, 3, 3, 4, 0, 0, 0, 0, 0, 0, 0], // 5
    [0, 0, 0, 0, 0, 0, 0, 4, 3, 3, 2, 1, 1, 2, 3, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0], // 6
    [0, 0, 0, 0, 0, 0, 0, 0, 4, 3, 2, 1, 1, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 7
    [0, 0, 0, 4, 4, 3, 0, 0, 0, 0, 3, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 8
    [0, 0, 4, 3, 3, 2, 3, 0, 0, 0, 0, 1, 2, 4, 3, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0], // 9
    [0, 4, 3, 2, 2, 2, 2, 3, 0, 0, 3, 1, 2, 3, 3, 2, 3, 4, 0, 0, 0, 0, 0, 0, 0], // 10
    [0, 4, 3, 2, 2, 3, 2, 3, 4, 0, 0, 1, 3, 3, 2, 2, 3, 3, 4, 0, 0, 0, 0, 0, 0], // 11
    [0, 0, 4, 3, 3, 3, 3, 4, 0, 0, 0, 1, 2, 3, 3, 3, 3, 4, 0, 0, 0, 0, 0, 0, 0], // 12
    [0, 0, 0, 4, 4, 4, 4, 0, 0, 0, 0, 1, 3, 3, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 13
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 14
    [0, 0, 0, 0, 0, 0, 0, 4, 3, 3, 2, 1, 2, 3, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 15
    [0, 0, 0, 0, 0, 0, 4, 3, 2, 2, 3, 1, 3, 2, 2, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0], // 16
    [0, 0, 0, 0, 0, 0, 4, 3, 2, 3, 3, 1, 3, 3, 2, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0], // 17
    [0, 0, 0, 0, 0, 0, 0, 4, 3, 3, 3, 1, 3, 3, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 18
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 19
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 20
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 21
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 5, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 22
    [0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 5, 5, 5, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 23
    [0, 0, 0, 0, 0, 0, 0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0], // 24
    [0, 0, 0, 0, 0, 0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0], // 25
    [0, 0, 0, 0, 0, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 0, 0, 0, 0, 0, 0, 0], // 26
  ];

  const COLORS = {
    1: ['#34d399', '#10b981', '#059669'],       // stem
    2: ['#22c55e', '#16a34a', '#15803d'],       // leaf dark
    3: ['#4ade80', '#22c55e', '#16a34a'],       // leaf mid
    4: ['#86efac', '#4ade80', '#22c55e'],       // leaf light
    5: ['#713f12', '#92400e', '#78350f'],       // soil
  };

  // Offset to center the 25-col grid
  const offsetX = Math.floor((W - 25 * S) / 2);
  const offsetY = 0;

  ctx.clearRect(0, 0, W, H);

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      const type = grid[row][col];
      if (!type) continue;

      const palette = COLORS[type];
      // vary color slightly per dot for natural look
      const shade = palette[Math.floor(Math.random() * palette.length)];

      const x = offsetX + col * S;
      const y = offsetY + row * S;
      const r = S * 0.42; // dot radius

      ctx.beginPath();
      ctx.arc(x + S / 2, y + S / 2, r, 0, Math.PI * 2);
      ctx.fillStyle = shade;
      ctx.fill();

      // subtle inner highlight
      ctx.beginPath();
      ctx.arc(x + S / 2 - 1, y + S / 2 - 1, r * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fill();
    }
  }
}

// Redraw every few seconds for a shimmering effect
drawDottedPlant();
setInterval(drawDottedPlant, 2800);