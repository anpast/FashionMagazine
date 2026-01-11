// 1. БАЗА ДАННЫХ (Твои статьи)
// В поле image пиши путь: './images/имя_твоей_картинки.jpg'
const articlesData = [
    {
        id: 1,
        title: "Тренды 2026: что носим?",
        excerpt: "В последний день каникул рука так и тянется к телефону, чтобы проверить, что там нападало в рабочую почту подбодрить себя обновлением гардероба.",
        category: "мода",
        date: "2026-03-15",
        image: "./images/statya1.jpg"
    },
    {
        id: 2,
        title: "Белым-бело",
        excerpt: "Нейтрально-белый — не только главный цвет 2026 года по версии Pantone, но и один из самых модных оттенков в макияже, судя по социальным сетям и свежим показам.",
        category: "красота",
        date: "2026-02-10",
        image: "./images/statya2.jpg"
    },
    {
        id: 3, // ЭТА БУДЕТ БОЛЬШОЙ (ШИРОКОЙ)
        title: "Модный тренд слоу-лайф",
        excerpt: "Чем быстрее мы живем и чем больше успеваем, тем важнее делать паузы и замедляться. Разбираемся, как тренд слоу-лайф учит нас заново дышать, слышать, видеть и ощущать и чем в этом смысле могут помочь окружающие нас предметы.",
        category: "образ жизни",
        date: "2026-01-20",
        image: "./images/statya3.jpg"
    },
    {
        id: 4,
        title: "35 пар обуви, которые будут греть вас всю зиму",
        excerpt: "С подачи важнейших модных игроков носим меховую обувь не только по необходимости (не май месяц!), но и для фэшн-удовольствия. Поэтому собрали всё сразу в одном месте — от ультратеплых мунбутов и зооморфных сапог до Гринч-балеток и норковых вьетнамок. ",
        category: "мода",
        date: "2025-12-05",
        image: "./images/statya4.jpg"
    },
    {
        id: 5,
        title: "Броши и гольфы",
        excerpt: "Аксессуары с недели моды в Париже.",
        category: "показы",
        date: "2026-03-01",
        image: "./images/statya5.jpg"
    }
];

// Картинки для слайдера (в шапке)
// Положи в папку images файлы slider1.jpg, slider2.jpg и т.д.
const heroImages = [
    "./images/slider1.png", 
    "./images/slider2.png",
    "./images/slider3.png"
];

// --- ДАЛЬШЕ КОД ЛОГИКИ (НЕ МЕНЯЙ) ---

let currentCategory = 'all';
let currentSearchQuery = '';
let currentSort = 'newest';

const articlesContainer = document.getElementById('articles-container');
const sectionTitle = document.getElementById('section-title');
const navLinks = document.querySelectorAll('.nav-menu a');
const sortSelect = document.getElementById('date-sort');
const searchInput = document.getElementById('search-input');
const searchToggleBtn = document.getElementById('search-toggle-btn');
const searchBar = document.getElementById('search-bar');
const closeSearchBtn = document.getElementById('close-search-btn');

// Слайдер
let currentSlide = 0;
const heroSlider = document.getElementById('hero-slider');

function changeSlide() {
    // Проверка, чтобы не было ошибки если картинки нет
    if(heroImages.length > 0) {
        heroSlider.style.backgroundImage = `url('${heroImages[currentSlide]}')`;
        currentSlide = (currentSlide + 1) % heroImages.length;
    }
}
setInterval(changeSlide, 3000);
changeSlide();

// Debounce (Задержка поиска)
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Фильтрация и Рендер
function filterAndRenderArticles() {
    let filtered = articlesData;

    // Категория
    if (currentCategory !== 'all') {
        filtered = filtered.filter(article => article.category.toLowerCase() === currentCategory.toLowerCase());
    }

    // Поиск
    if (currentSearchQuery) {
        const query = currentSearchQuery.toLowerCase();
        filtered = filtered.filter(article => 
            article.title.toLowerCase().includes(query) || 
            article.excerpt.toLowerCase().includes(query)
        );
    }

    // Сортировка
    filtered.sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        return currentSort === 'newest' ? dateB - dateA : dateA - dateB;
    });

    renderArticles(filtered);
}

// Отрисовка HTML
function renderArticles(articles) {
    articlesContainer.innerHTML = ''; 

    if (articles.length === 0) {
        articlesContainer.innerHTML = '<p style="grid-column: 1/-1; text-align:center;">Статьи не найдены</p>';
        return;
    }

    articles.forEach(article => {
        const articleElement = document.createElement('a');
        articleElement.href = `article.html?id=${article.id}`;
        articleElement.className = 'article-card';
        
        articleElement.innerHTML = `
            <img src="${article.image}" alt="${article.title}" class="article-image">
            <div class="card-content">
                <div class="card-header">
                    <h3 class="article-title">${article.title}</h3>
                    <div class="arrow-icon">→</div>
                </div>
                <p class="article-excerpt">${article.excerpt}</p>
            </div>
        `;
        articlesContainer.appendChild(articleElement);
    });
}

// Слушатели событий
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.dataset.category;
        
        // Обновляем заголовок с иконкой
        const titleText = currentCategory === 'all' ? 'ВСЕ СТАТЬИ' : currentCategory.toUpperCase();
        sectionTitle.innerHTML = `${titleText} <span class="filter-icon">///</span>`;
        
        filterAndRenderArticles();
    });
});

sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    filterAndRenderArticles();
});

const handleSearch = debounce((e) => {
    currentSearchQuery = e.target.value.trim();
    filterAndRenderArticles();
}, 300);

searchInput.addEventListener('input', handleSearch);

searchToggleBtn.addEventListener('click', () => {
    searchBar.classList.add('active');
    searchInput.focus();
});

closeSearchBtn.addEventListener('click', () => {
    searchBar.classList.remove('active');
    searchInput.value = '';
    currentSearchQuery = '';
    filterAndRenderArticles();
});

// Запуск
filterAndRenderArticles();