/* ===========================================================
   МАНІФЕСТ МЕДІА
   Сторінка запитує з мережі тільки те, що перелічено тут.
   Поки рядок дорівнює null, файл не існує, і нічого не
   завантажується: консоль лишається чистою, а сайт цілим.

   Щоб увімкнути файл: покладіть його в assets/ або
   assets/photos/ і зніміть коментар із потрібного рядка.
   =========================================================== */
window.NYTKA_MEDIA = {

  /* ---- герой ---------------------------------------------
     hero-scrub.mp4 це відео, підготовлене під прокрутку
     (короткий інтервал ключових кадрів). Готується командою
     з інструкції в assets/photos/README.txt.
     heroVideoBytes це реальний розмір файлу в байтах, запасний
     варіант, якщо хостинг не віддає Content-Length.
  --------------------------------------------------------- */
  heroVideo: 'assets/hero-scrub.mp4',
  heroVideoBytes: 572662,
  heroVideoFps: 24,         // частота кадрів вихідного файлу
  heroPoster: 'assets/hero-poster.jpg',
  heroEnding: 'assets/hero-ending.jpg',

  /* ---- відео студії (без автозапуску) --------------------- */
  studioVideo: null,        // 'assets/studio.mp4'
  studioVideoPoster: null,  // 'assets/studio-poster.jpg'

  /* ---- фотографії ----------------------------------------
     Ключ ліворуч це місце на сторінці, воно не змінюється.
     Шлях праворуч це ваш файл.
  --------------------------------------------------------- */
  photos: {
    'service-classic':   'assets/photos/service-classic.jpg',
    'service-deep':      'assets/photos/service-deep.jpg',
    'service-relax':     'assets/photos/service-relax.jpg',
    'service-sport':     'assets/photos/service-sport.jpg',
    'service-lymph':     'assets/photos/service-lymph.jpg',
    'service-head':      'assets/photos/service-head.jpg',
    'service-cellulite': 'assets/photos/service-cellulite.jpg',
    'service-duo':       'assets/photos/service-duo.jpg',
    'step-1':            'assets/photos/step-1.jpg',
    'step-2':            'assets/photos/step-2.jpg',
    'step-3':            'assets/photos/step-3.jpg',
    'studio-1':          'assets/photos/studio-1.jpg',
    'studio-2':          'assets/photos/studio-2.jpg',
    // Портрет дзеркально відображений: в оригіналі жінка дивиться ліворуч,
    // тобто зі сторінки геть, а в розвороті вона має дивитись на цитату.
    'review-1':          'assets/photos/review-1.jpg'
  }
};
