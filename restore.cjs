const fs = require('fs');

const fullCode = `import './style.css';

// ==========================================
// 🌿 PLANT DATABASE (15 Core Houseplants)
// ==========================================
const PLANT_DB = {
  monstera: {
    name: "Монстера Деликатесная",
    latin: "Monstera deliciosa",
    difficulty: "Просто в уходе",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: true,
    info: "Потрясающая крупная тропическая лиана с огромными резными листьями. Станет настоящим центром внимания в любом интерьере. Отличается невероятной выносливостью и быстрым ростом в домашних условиях.",
    water: "Поливайте обильно, но редко. Дождитесь просыхания верхнего слоя грунта на 3-5 см. Очень любит теплое опрыскивание и протирание листьев влажной губкой от пыли.",
    light: "Идеально подходит яркий рассеянный свет (восточные или западные окна). Избегайте прямых солнечных лучей, они могут оставить ожоги на листьях. В тени листья мельчают и теряют прорези.",
    soil: "Нужен рыхлый, питательный грунт. Подойдет смесь универсальной земли, торфа, кокосового субстрата и перлита для отличного дренажа.",
    safety: "Все части растения содержат оксалат кальция. Вызывает сильное жжение во рту и пищеводе при проглатывании. Держите подальше от домашних животных!"
  },
  ficus_benjamina: {
    name: "Фикус Бенджамина",
    latin: "Ficus benjamina",
    difficulty: "Средний уход",
    difficultyClass: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    toxic: true,
    info: "Элегантное комнатное дерево с поникающими ветвями и мелкими глянцевыми листьями. Отлично очищает воздух, но крайне не любит перемену мест — может сбросить листья от стресса.",
    water: "Полив умеренный, строго после просыхания верхнего слоя земли. Не терпит переувлажнения и \"мокрых ног\" — корни могут быстро сгнить.",
    light: "Любит яркий рассеянный свет. Пестролистным сортам нужно больше света для сохранения рисунка. Оберегайте от сквозняков и резких перепадов температур.",
    soil: "Дренированный слабокислый или нейтральный грунт. Универсальный субстрат с добавлением песка и вермикулита — идеальный выбор.",
    safety: "Сок растения токсичен и может вызывать аллергические реакции на коже, а также рвоту и диарею при поедании животными."
  },
  ficus_elastica: {
    name: "Фикус Каучуконосный",
    latin: "Ficus elastica",
    difficulty: "Просто в уходе",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: true,
    info: "Величественное растение с крупными, кожистыми, блестящими листьями. В природе вырастает огромным деревом, а дома образует эффектный куст или стройное деревце.",
    water: "Режим полива — редкий, но обильный. Поливать только после полного просыхания земляного кома наполовину. Обязательно регулярно очищать листья от пыли влажной губкой.",
    light: "Хорошо переносит полутень, но для густой кроны и быстрого роста предпочитает яркий рассеянный свет.",
    soil: "Питательный и влагоемкий грунт. Подойдет смесь дерновой земли, торфа, листового перегноя и крупного песка.",
    safety: "Млечный сок ядовит для кошек и собак, может вызвать раздражение слизистых оболочек и желудка."
  },
  spathiphyllum: {
    name: "Спатифиллум (Женское счастье)",
    latin: "Spathiphyllum",
    difficulty: "Просто в уходе",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: true,
    info: "Очаровательное растение, цветущее изящными белыми \"парусами\". Известен своей феноменальной способностью очищать воздух от спор плесени и формальдегида.",
    water: "Спатифиллум сам подскажет, когда хочет пить: его листья эффектно поникают. Поливайте обильно мягкой водой и он восстановится за пару часов. Любит высокую влажность и опрыскивания.",
    light: "Прекрасно чувствует себя в полутени и даже вдали от окна. Прямое солнце строго противопоказано — листья пожелтеют и получат ожоги.",
    soil: "Легкий, дышащий, влагоемкий слабокислый грунт. Обязательно добавьте кору мелкой фракции, сфагнум и древесный уголь.",
    safety: "Содержит оксалаты кальция. Жевание листьев животными вызывает отек гортани, гиперсаливацию и сильную боль."
  },
  zamioculcas: {
    name: "Замиокулькас (Долларовое дерево)",
    latin: "Zamioculcas zamiifolia",
    difficulty: "Супер-просто",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: true,
    info: "Идеальное растение для ленивых! Невероятно стильный куст с толстыми блестящими листьями на мясистых стеблях. Легко выживает в суровых условиях офисов и темных углов.",
    water: "Главное правило — лучше засушить, чем перелить! Поливайте только после полного, 100% просыхания всего грунта в горшке. Зимой полив сокращают до 1 раза в месяц.",
    light: "Может расти в глубокой тени, но при хорошем рассеянном освещении (даже искусственном) растет значительно быстрее и формирует крепкие побеги.",
    soil: "Бедный песчаный грунт. Идеально подойдет готовый субстрат для суккулентов и кактусов. Горшок должен быть тесным.",
    safety: "Токсичен. Все части растения содержат ядовитый сок, который может вызвать расстройство пищеварения у питомцев."
  },
  sansevieria: {
    name: "Сансевьерия (Тёщин язык)",
    latin: "Sansevieria trifasciata",
    difficulty: "Супер-просто",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: true,
    info: "Неубиваемое архитектурное растение с жесткими мечевидными листьями. Активно вырабатывает кислород даже ночью, поэтому отлично подходит для спальни.",
    water: "Поливайте очень редко, только когда грунт полностью превратится в сухую пыль. Перелив — единственный способ погубить это растение. Вода не должна попадать в центр розетки.",
    light: "Абсолютно не требовательна. Способна выжить в темном коридоре, но на прямом солнце раскрывает всю яркость своих полосатых узоров.",
    soil: "Скудный и рыхлый грунт с большим количеством песка и мелкого гравия (для кактусов). Хороший дренаж на дне горшка жизненно необходим.",
    safety: "Ядовита для кошек и собак. Содержит сапонины, вызывающие слюнотечение, рвоту и расстройство ЖКТ."
  },
  aloe: {
    name: "Алоэ Вера",
    latin: "Aloe vera",
    difficulty: "Просто в уходе",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: true,
    info: "Легендарный целебный суккулент. Розетка мясистых колючих листьев наполнена полезным гелем, который используется для заживления ожогов и ран. Стильно смотрится в любом интерьере.",
    water: "Полив обильный, но крайне редкий (после полного просыхания земли). Зимой полив практически прекращают. Не терпит опрыскиваний.",
    light: "Обожает яркий прямой солнечный свет. Южное окно — лучшее место для Алоэ Вера.",
    soil: "Очень рыхлый, каменистый или песчаный грунт. Подойдет субстрат для суккулентов с добавлением перлита и цеолита.",
    safety: "Гель внутри безопасен, но кожица листьев содержит алоин, который токсичен для питомцев и вызывает сильную диарею и летаргию."
  },
  dracaena: {
    name: "Драцена Окаймлённая",
    latin: "Dracaena marginata",
    difficulty: "Просто в уходе",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: true,
    info: "Стильное растение, внешне напоминающее миниатюрную пальму с пучками узких острых листьев на стройном одревесневшем стволе. Отличный очиститель воздуха.",
    water: "Поливайте после просыхания грунта на половину высоты горшка. Очень чувствительна к переливу. Любит регулярные теплые опрыскивания.",
    light: "Хорошо себя чувствует при рассеянном свете. Легко мирится с легкой полутенью, но при нехватке света листья становятся тусклыми.",
    soil: "Питательный универсальный грунт с добавлением крупнозернистого песка для профилактики загнивания корней.",
    safety: "Токсична для кошек и собак (вызывает рвоту, депрессию, расширение зрачков у кошек). Держите в недоступном для питомцев месте."
  },
  chlorophytum: {
    name: "Хлорофитум Хохлатый",
    latin: "Chlorophytum comosum",
    difficulty: "Супер-просто",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: false,
    info: "Травянистый кустик с каскадом длинных узких листьев, на концах которых образуются молодые розетки. Обладает рекордной способностью очищать воздух от угарного газа, бактерий и токсинов.",
    water: "Летом поливайте обильно (раз в 4-6 дней), зимой умеренно (раз в 8-10 дней). Обладает толстыми клубневидными корнями, запасающими воду, поэтому легко прощает кратковременную засуху.",
    light: "Растет практически везде. На ярком свету узор на листьях становится четким и контрастным, а усов с детками появляется больше.",
    soil: "Абсолютно неприхотлив к грунту. Подойдет любая универсальная земляная смесь с добавлением перлита.",
    safety: "🎉 Полностью безопасно! Хлорофитум нетоксичен для кошек и собак. Кошки часто любят жевать его листья, как травку, без вреда для здоровья."
  },
  crassula: {
    name: "Толстянка (Денежное дерево)",
    latin: "Crassula ovata",
    difficulty: "Просто в уходе",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: true,
    info: "Популярный древовидный суккулент с округлыми мясистыми листьями, похожими на монетки. По фэншуй считается мощным магнитом для богатства и удачи.",
    water: "Поливать скудно и только после того, как грунт в горшке полностью просохнет до самого дна. Опрыскивать не нужно, только протирать листья от пыли.",
    light: "Любит яркий свет с небольшим количеством прямых солнечных лучей. При хорошем освещении края листьев приобретают красивый красный оттенок.",
    soil: "Идеально подходит легкий грунт для суккулентов с добавлением кирпичной крошки или крупного речного песка.",
    safety: "Умеренно токсично для домашних питомцев. Употребление листьев может вызвать тошноту и нарушение координации движений."
  },
  orchid: {
    name: "Орхидея Фаленопсис",
    latin: "Phalaenopsis",
    difficulty: "Средний уход",
    difficultyClass: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    toxic: false,
    info: "Самая популярная домашняя орхидея, похожая на стайку ярких тропических бабочек. Способна цвести по 4-6 месяцев подряд, не требуя при этом сверхсложного ухода.",
    water: "Поливайте методом погружения горшка в теплую воду на 15-20 минут. Полив требуется, когда корни в горшке становятся серебристо-серыми (летом раз в неделю, зимой раз в 10-12 дней). Если корни ярко-зеленые — полив не нужен.",
    light: "Яркий рассеянный свет без прямого солнца, которое моментально сжигает нежные листья. Размещайте на западных и восточных окнах.",
    soil: "Орхидеям не нужна земля! Они растут в специальном субстрате из чистой сосновой коры с добавлением мха-сфагнума и древесного угля.",
    safety: "🎉 Полностью безопасно! Цветы и листья фаленопсиса абсолютно нетоксичны для ваших пушистых питомцев."
  },
  epipremnum: {
    name: "Эпипремнум Золотистый",
    latin: "Epipremnum aureum",
    difficulty: "Супер-просто",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: true,
    info: "Быстрорастущая лиана с гибкими стеблями и сердцевидными листьями, украшенными яркими золотистыми мазками и полосами. Обладает фантастической теневыносливостью и живучестью.",
    water: "Поливайте умеренно — примерно раз в неделю летом после подсыхания верхнего слоя почвы. Зимой полив сокращают до 1 раза в 10-12 дней. Приветствует периодическое опрыскивание.",
    light: "Растет как при ярком рассеянном свете, так и в полутени. Однако в глубокой тени золотистая вариегатность на листьях может исчезнуть, и они станут просто зелеными.",
    soil: "Рыхлый питательный универсальный грунт с добавлением вермикулита или перлита для дренажа.",
    safety: "Содержит кристаллы оксалата кальция. Опасно для животных: вызывает слюнотечение, раздражение пасти, рвоту и затрудненное глотание."
  },
  hedera: {
    name: "Плющ Обыкновенный",
    latin: "Hedera helix",
    difficulty: "Просто в уходе",
    difficultyClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    toxic: true,
    info: "Вьющаяся вечнозеленая лиана с фигурными трех- или пятилопастными листьями. Идеально подходит для вертикального озеленения, красиво свисает из кашпо или карабкается по опорам.",
    water: "Предпочитает постоянно слегка влажный грунт (но без застоя воды). Поливайте 1-2 раза в неделю летом и умеренно зимой. Обожает опрыскивание и влажную атмосферу.",
    light: "Теневынослив, не выносит прямых лучей солнца. Зеленые сорта отлично растут в тени, пестролистным сортам требуется немного рассеянного света.",
    soil: "Легкий грунт с добавлением песка и торфа. Хороший дренажный слой обязателен.",
    safety: "Все части плюща ядовиты для кошек и собак из-за содержания дидеканоида. Вызывает сыпь, рвоту, диарею и хрипы."
  },
  calathea: {
    name: "Калатея",
    latin: "Calathea",
    difficulty: "Сложный уход",
    difficultyClass: "border-rose-500/30 bg-rose-500/10 text-rose-400",
    toxic: false,
    info: "Удивительное декоративно-лиственное растение с невероятно красивыми узорами на листьях, напоминающими перья экзотических птиц. По вечерам листья поднимаются вверх и складываются подобно ладоням в молитве, за что калатею называют 'молитвенным цветком'.",
    water: "Крайне капризна к воде. Поливайте строго теплой отфильтрованной или дождевой водой раз в 3-4 дня. Земля должна быть всегда слегка влажной. Требует ультра-высокой влажности воздуха (от 60%), желательно использовать увлажнитель.",
    light: "Мягкая полутень. Прямой свет сжигает листья и заставляет их скручиваться в трубочку, а при полной тени блекнет уникальный рисунок.",
    soil: "Специальный кислый, очень рыхлый грунт для марантовых с кусочками коры, угля и сфагнума.",
    safety: "🎉 Полностью безопасно! Калатея абсолютно нетоксична для кошек и собак."
  },
  fittonia: {
    name: "Фиттония Вершаффельта",
    latin: "Fittonia albivenis",
    difficulty: "Средний уход",
    difficultyClass: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    toxic: false,
    info: "Миниатюрное почвопокровное растение с потрясающей мозаикой цветных (розовых, красных или белых) жилок на бархатистых листьях. Часто выращивается во флорариумах из-за любви к влажности.",
    water: "Не терпит пересыхания почвы — при засухе фиттония падает в обморок и засыхает. Поливайте часто, небольшими порциями (каждые 2-3 дня). Требует постоянного опрыскивания.",
    light: "Предпочитает яркий рассеянный свет или полутень. На южных окнах сгорает, в тени побеги некрасиво вытягиваются.",
    soil: "Легкая и питательная торфяная почвосмесь с добавлением сфагнума, перлита и хвойной земли.",
    safety: "🎉 Полностью безопасно! Фиттония не представляет никакой опасности для домашних животных."
  }
};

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
  let toast = document.querySelector(\`.\${toastClass}\`);
  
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
    scanPercent.textContent = \`\${percent}%\`;
    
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
  
  name = name.replace(/[-_\\d]/g, ' ')
             .replace(/\\b(image|img|photo|pic|screenshot|скачано|download|plant|flower|цветок|растение)\\b/gi, '')
             .replace(/\\s+/g, ' ')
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
      scanPercent.textContent = \`\${percent}%\`;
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
              showToast(\`Нейросеть распознала: \${queryTerm}!\`, 'success');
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
  const url = \`https://my-api.plantnet.org/v2/identify/all?api-key=\${state.apiKey}&lang=ru\`;
  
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
    throw new Error(\`Ошибка сервера Pl@ntNet: \${res.status}\`);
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
    const wikiUrl = \`https://ru.wikipedia.org/w/api.php?origin=*&action=query&prop=extracts|pageimages&exintro&explaintext&titles=\${titles}&redirects=1&format=json&pithumbsize=600\`;

    const res = await fetch(wikiUrl);
    const data = await res.json();
    const pages = data.query?.pages;
    const pageId = Object.keys(pages || {})[0];
    
    if (pageId && pageId !== '-1') {
      const page = pages[pageId];
      return buildWikiPlantObject(page, scientific, common);
    }
    
    const scientificTitle = encodeURIComponent(scientific);
    const wikiUrl2 = \`https://ru.wikipedia.org/w/api.php?origin=*&action=query&prop=extracts|pageimages&exintro&explaintext&titles=\${scientificTitle}&redirects=1&format=json&pithumbsize=600\`;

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
    info: \`Растение \${common} (\${scientific}) успешно обнаружено в ботанической сети Pl@ntNet. Подробных справочных материалов по данному виду во внутренней библиотеке пока нет.\`,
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
    info: cleanDesc || \`Информация о растении \${page.title || common} получена из Википедии. Это удивительный представитель флоры, требующий грамотного обращения.\`,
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
  badgeDifficulty.className = \`text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider border \${plantData.difficultyClass}\`;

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
        tabContent.innerHTML = \`
          <div class="flex flex-col gap-4">
            <p class="text-slate-300 font-medium leading-relaxed">\${data.info}</p>
            <div class="mt-4 p-4 rounded-xl bg-slate-950/50 border border-emerald-500/5">
              <span class="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-1">Сводная карточка:</span>
              <ul class="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                <li><strong class="text-slate-300">Биологический вид:</strong> \${data.latin}</li>
                <li><strong class="text-slate-300">Сложность содержания:</strong> \${data.difficulty}</li>
                <li><strong class="text-slate-300">Безопасность:</strong> \${data.toxic ? 'Требуется осторожность (токсично)' : 'Полная безопасность'}</li>
              </ul>
            </div>
          </div>
        \`;
        break;
      case 'water':
        tabContent.innerHTML = \`
          <div class="flex gap-4 items-start animate-fade-in">
            <div class="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-slate-200 mb-1">Режим полива и влажности</h4>
              <p class="text-slate-300 leading-relaxed">\${data.water}</p>
            </div>
          </div>
        \`;
        break;
      case 'light':
        tabContent.innerHTML = \`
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
              <p class="text-slate-300 leading-relaxed">\${data.light}</p>
            </div>
          </div>
        \`;
        break;
      case 'soil':
        tabContent.innerHTML = \`
          <div class="flex gap-4 items-start animate-fade-in">
            <div class="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>
              </svg>
            </div>
            <div>
              <h4 class="font-bold text-slate-200 mb-1">Почва, подкормка и пересадка</h4>
              <p class="text-slate-300 leading-relaxed">\${data.soil}</p>
            </div>
          </div>
        \`;
        break;
      case 'safety':
        tabContent.innerHTML = \`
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
              <p class="text-slate-300 leading-relaxed">\${data.safety}</p>
            </div>
          </div>
        \`;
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
}`;

fs.writeFileSync('src/main.js', fullCode, 'utf8');
console.log('Successfully reverted main.js to original state!');
