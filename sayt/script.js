"use strict";

/* =====================================================================
   0. ЯЗЫКИ
   Ключ словаря: русский текст. Значение: [узбекский, английский].
   ===================================================================== */

const LANGS = ["uz", "ru", "en"];

const UI = {
  "Коран": ["Qur’on", "Quran"],
  "Чтецы": ["Qorilar", "Reciters"],
  "Дуа": ["Duolar", "Duas"],
  "Книги": ["Kitoblar", "Books"],
  "Избранное": ["Tanlangan", "Favourites"],
  "К содержанию": ["Mazmunga o‘tish", "Skip to content"],
  "Разделы": ["Bo‘limlar", "Sections"],
  "Язык": ["Til", "Language"],
  "Слушай и читай Коран.": ["Qur’onni tinglang va o‘qing.", "Listen to and read the Quran."],
  "Чтец или сура: Судайс, Ясин, 18": ["Qori yoki sura: Sudays, Yosin, 18", "Reciter or surah: Sudais, Yasin, 18"],
  "Найти чтеца или суру": ["Qori yoki surani topish", "Find a reciter or surah"],
  "{0} и все 114 сур с арабским текстом и переводом на узбекский, русский и английский.": [
    "{0} hamda 114 suraning arabcha matni, o‘zbekcha, ruscha va inglizcha tarjimasi.",
    "{0} and all 114 surahs in Arabic with Uzbek, Russian and English translations."
  ],
  "Аудио: mp3quran.net и way2quran.com. Переводы Корана: Мухаммад Содик Мухаммад Юсуф, Эльмир Кулиев, Saheeh International.": [
    "Audio: mp3quran.net va way2quran.com. Qur’on tarjimalari: Shayx Muhammad Sodiq Muhammad Yusuf, Elmir Kuliyev, Saheeh International.",
    "Audio: mp3quran.net and way2quran.com. Quran translations: Muhammad Sodiq Muhammad Yusuf, Elmir Kuliev, Saheeh International."
  ],
  "Клавиши: пробел ставит на паузу, ← и → перематывают на 10 секунд, P и N переключают суру, M выключает звук.": [
    "Tugmalar: probel to‘xtatadi, ← va → 10 soniyaga suradi, P va N surani almashtiradi, M ovozni o‘chiradi.",
    "Keys: Space pauses, ← and → skip 10 seconds, P and N change surah, M mutes."
  ],

  "Узбекистан": ["O‘zbekiston", "Uzbekistan"],
  "Египет": ["Misr", "Egypt"],
  "Саудовская Аравия": ["Saudiya Arabistoni", "Saudi Arabia"],
  "Кувейт": ["Quvayt", "Kuwait"],
  "Марокко": ["Marokash", "Morocco"],
  "ОАЭ": ["BAA", "UAE"],
  "Турция": ["Turkiya", "Turkey"],
  "Россия": ["Rossiya", "Russia"],
  "Йемен": ["Yaman", "Yemen"],
  "Оман": ["Ummon", "Oman"],
  "Алжир": ["Jazoir", "Algeria"],
  "Судан": ["Sudan", "Sudan"],

  "Хафс": ["Hafs", "Hafs"],
  "Варш": ["Varsh", "Warsh"],
  "Калун": ["Qolun", "Qalun"],
  "Шуба": ["Shu’ba", "Shu‘bah"],
  "Ад-Дури": ["Ad-Duriy", "Ad-Duri"],
  "Мураттал": ["Murattal", "Murattal"],
  "Мураттал, 1967 год": ["Murattal, 1967-yil", "Murattal, 1967"],
  "Муджаввад": ["Mujavvad", "Mujawwad"],
  "Учебная запись": ["O‘rgatuvchi", "Teaching"],
  "Мураттал, Варш": ["Murattal, Varsh", "Murattal, Warsh"],
  "Мураттал, Калун": ["Murattal, Qolun", "Murattal, Qalun"],
  "Мураттал, ад-Дури": ["Murattal, ad-Duriy", "Murattal, ad-Duri"],
  "Избранное чтение": ["Saralangan tilovat", "Selected recitation"],

  "Полный Коран": ["To‘liq Qur’on", "Complete Quran"],
  "Страна": ["Davlat", "Country"],
  "Все страны": ["Barcha davlatlar", "All countries"],
  "Только полный Коран": ["Faqat to‘liq Qur’on", "Complete Quran only"],
  "Суры": ["Suralar", "Surahs"],
  "Ничего не найдено. Проверь написание или сбрось фильтры.": [
    "Hech narsa topilmadi. Yozuvni tekshiring yoki filtrlarni olib tashlang.",
    "Nothing found. Check the spelling or clear the filters."
  ],
  "Продолжить: {0}": ["Davom ettirish: {0}", "Continue: {0}"],
  "{0}, с {1}": ["{0}, {1} dan", "{0}, from {1}"],
  "Продолжить чтение: {0}, аят {1}": ["O‘qishni davom ettirish: {0}, {1}-oyat", "Continue reading: {0}, ayah {1}"],

  "Название, смысл или номер": ["Nomi yoki raqami", "Name, meaning or number"],
  "Название, смысл или номер суры": ["Suraning nomi yoki raqami", "Surah name, meaning or number"],
  "Найти суру": ["Surani topish", "Find a surah"],
  "Место ниспослания": ["Nozil bo‘lgan joyi", "Place of revelation"],
  "Все суры": ["Barcha suralar", "All surahs"],
  "Мекканские": ["Makkiy", "Meccan"],
  "Мединские": ["Madaniy", "Medinan"],
  "мекканская": ["Makkada nozil bo‘lgan", "Meccan"],
  "мединская": ["Madinada nozil bo‘lgan", "Medinan"],
  "Джуз": ["Juz", "Juz"],
  "Все джузы": ["Barcha juzlar", "All juz"],
  "Джуз {0}": ["{0}-juz", "Juz {0}"],
  "Такой суры нет. Попробуй номер от 1 до 114 или сбрось фильтры.": [
    "Bunday sura yo‘q. 1 dan 114 gacha raqam kiriting yoki filtrlarni olib tashlang.",
    "No such surah. Try a number from 1 to 114 or clear the filters."
  ],
  "Сура {0}": ["{0}-sura", "Surah {0}"],
  "Сура: {0}": ["{0} surasi", "Surah {0}"],
  "Слушать: {0}": ["Tinglash: {0}", "Listen: {0}"],
  "Другие чтецы этой суры: {0}": ["Bu suraning boshqa qorilari: {0}", "Other reciters of this surah: {0}"],
  "Соседние суры": ["Qo‘shni suralar", "Neighbouring surahs"],

  "Текст суры": ["Sura matni", "Surah text"],
  "Арабский": ["Arabcha", "Arabic"],
  "Перевод": ["Tarjima", "Translation"],
  "Транскрипция": ["Transkripsiya", "Transliteration"],
  "Сплошной текст": ["Mushaf ko‘rinishi", "Continuous text"],
  "Кириллица": ["Kirill yozuvi", "Cyrillic script"],
  "Язык перевода": ["Tarjima tili", "Translation language"],
  "Уменьшить текст": ["Matnni kichraytirish", "Smaller text"],
  "Увеличить текст": ["Matnni kattalashtirish", "Larger text"],
  "Загружаю текст…": ["Matn yuklanmoqda…", "Loading text…"],
  "Загружаю перевод…": ["Tarjima yuklanmoqda…", "Loading translation…"],
  "Текст не загрузился. Проверь интернет. ": ["Matn yuklanmadi. Internetni tekshiring. ", "The text did not load. Check your connection. "],
  "Перевод не загрузился. Проверь интернет.": ["Tarjima yuklanmadi. Internetni tekshiring.", "The translation did not load. Check your connection."],
  "Загрузить ещё раз": ["Qayta yuklash", "Load again"],
  "Текст дан в чтении Хафс. У чтецов в передаче Варш, Калун, Шуба и ад-Дури слова и нумерация аятов местами отличаются.": [
    "Matn Hafs rivoyatida berilgan. Varsh, Qolun, Shu’ba va ad-Duriy rivoyatlarida ayrim so‘zlar va oyat raqamlari farq qiladi.",
    "The text follows the Hafs reading. Words and ayah numbers differ in places for reciters of Warsh, Qalun, Shu‘bah and ad-Duri."
  ],

  "Все чтецы": ["Barcha qorilar", "All reciters"],
  "Передача: {0}": ["Rivoyat: {0}", "Reading: {0}"],
  "Версия записи": ["Yozuv turi", "Recording"],
  "Выбрана запись: {0}.": ["Tanlangan yozuv: {0}.", "Recording selected: {0}."],
  "Слушать с начала": ["Boshidan tinglash", "Listen from the start"],
  "Поделиться": ["Ulashish", "Share"],
  "Ссылка скопирована.": ["Havola nusxalandi.", "Link copied."],
  "Скопировано.": ["Nusxalandi.", "Copied."],
  "Скопировать": ["Nusxalash", "Copy"],
  "Браузер не дал скопировать. Возьми ссылку из адресной строки.": [
    "Brauzer nusxalashga ruxsat bermadi. Havolani manzil satridan oling.",
    "The browser blocked copying. Take the link from the address bar."
  ],
  "Браузер не дал скопировать.": ["Brauzer nusxalashga ruxsat bermadi.", "The browser blocked copying."],
  "Джуз {0} начинается с суры {1}, аят {2}. Суры звучат целиком, без обрезки по границам джуза.": [
    "{0}-juz {1} surasining {2}-oyatidan boshlanadi. Suralar to‘liq eshittiriladi, juz chegarasida kesilmaydi.",
    "Juz {0} starts at surah {1}, ayah {2}. Surahs play in full and are not cut at juz boundaries."
  ],
  "У этого чтеца нет подходящих записей.": ["Bu qorida mos yozuv yo‘q.", "This reciter has no matching recordings."],
  "Читать текст суры: {0}": ["Sura matnini o‘qish: {0}", "Read the text of {0}"],
  "Читать текст": ["Matnni o‘qish", "Read the text"],

  "Добавить в избранное": ["Tanlanganlarga qo‘shish", "Add to favourites"],
  "Удалить из избранного": ["Tanlanganlardan olib tashlash", "Remove from favourites"],
  "Удалено из избранного.": ["Tanlanganlardan olib tashlandi.", "Removed from favourites."],
  "Вернуть": ["Qaytarish", "Undo"],
  "Слушать всё подряд": ["Hammasini ketma-ket tinglash", "Play all"],
  "Здесь появятся суры и дуа, которые ты отметишь сердечком. ": [
    "Yurakcha bilan belgilagan sura va duolaringiz shu yerda chiqadi. ",
    "Surahs and duas you mark with a heart will appear here. "
  ],
  "Выбрать чтеца": ["Qori tanlash", "Choose a reciter"],

  "Название или слова дуа": ["Duo nomi yoki so‘zlari", "Dua title or words"],
  "Найти дуа": ["Duo topish", "Find a dua"],
  "Дуа из Корана и сборника «Хиснуль-муслим» на арабском языке с переводом.": [
    "Qur’on va «Hisnul muslim» to‘plamidagi duolar arabcha matni va tarjimasi bilan.",
    "Duas from the Quran and the collection Hisn al-Muslim, in Arabic with translation."
  ],
  "Все дуа": ["Barcha duolar", "All duas"],
  "Из Корана": ["Qur’ondan", "From the Quran"],
  "Утро и вечер": ["Tong va kech", "Morning and evening"],
  "Сон": ["Uyqu", "Sleep"],
  "Дом и быт": ["Uy va kundalik", "Home and daily life"],
  "Намаз": ["Namoz", "Prayer"],
  "Прощение": ["Istig‘for", "Forgiveness"],
  "Трудности": ["Qiyinchilikda", "Hardship"],
  "Еда и пост": ["Taom va ro‘za", "Food and fasting"],
  "Путь": ["Safar", "Travel"],
  "Люди": ["Insonlar uchun", "For others"],
  "Природа": ["Tabiat", "Nature"],
  "Такого дуа нет. Измени запрос или выбери другой раздел.": [
    "Bunday duo topilmadi. So‘rovni o‘zgartiring yoki boshqa bo‘lim tanlang.",
    "No such dua. Change your search or pick another section."
  ],
  "Коран, {0}": ["Qur’on, {0}", "Quran, {0}"],
  "Хиснуль-муслим": ["Hisnul muslim", "Hisn al-Muslim"],

  "Все книги": ["Barcha kitoblar", "All books"],
  "Читать на сайте": ["Shu saytda o‘qish", "Read on this site"],
  "Бесплатно в других библиотеках": ["Boshqa kutubxonalarda bepul", "Free in other libraries"],
  "Книга откроется на сайте Национальной библиотеки Узбекистана или Mutolaa.": [
    "Kitob O‘zbekiston Milliy kutubxonasi yoki Mutolaa saytida ochiladi.",
    "The book opens on the site of the National Library of Uzbekistan or Mutolaa."
  ],
  "В приложениях издателя": ["Nashriyot ilovalarida", "In the publisher’s apps"],
  "Эти книги защищены авторским правом. Полный текст открыт в приложениях с подпиской.": [
    "Bu kitoblar mualliflik huquqi bilan himoyalangan. To‘liq matn ilovalarda obuna orqali ochiladi.",
    "These books are under copyright. The full text is available in apps by subscription."
  ],
  "Читать": ["O‘qish", "Read"],
  "Читать дальше": ["O‘qishni davom ettirish", "Continue reading"],
  "Книга {0}": ["{0}-kitob", "Book {0}"],
  "Глава {0} из {1}": ["{1} bobdan {0}-bob", "Chapter {0} of {1}"],
  "Содержание: {0}": ["Mundarija: {0}", "Contents: {0}"],
  "Соседние главы": ["Qo‘shni boblar", "Neighbouring chapters"],
  "Перейти к месту, где ты остановился": ["To‘xtagan joyingizga o‘tish", "Go to where you stopped"],
  "Текст из Викитеки, общественное достояние.": ["Matn Vikimanbadan olingan, hammaga ochiq mulk.", "Text from Wikisource, in the public domain."],
  "Открыть приложение": ["Ilovani ochish", "Open the app"],

  "Аудиоплеер": ["Audiopleyer", "Audio player"],
  "Перемотка": ["Vaqtni surish", "Seek"],
  "Громкость": ["Ovoz balandligi", "Volume"],
  "Скорость": ["Tezlik", "Speed"],
  "Таймер сна": ["Uyqu taymeri", "Sleep timer"],
  "Без таймера": ["Taymersiz", "No timer"],
  "Сон через 15 мин": ["15 daqiqadan so‘ng", "Sleep in 15 min"],
  "Сон через 30 мин": ["30 daqiqadan so‘ng", "Sleep in 30 min"],
  "Сон через 60 мин": ["60 daqiqadan so‘ng", "Sleep in 60 min"],
  "Сон после суры": ["Sura tugagach", "Sleep after surah"],
  "Пауза": ["Pauza", "Pause"],
  "Слушать": ["Tinglash", "Play"],
  "Без повтора": ["Takrorsiz", "No repeat"],
  "Повтор суры": ["Surani takrorlash", "Repeat surah"],
  "Повтор списка": ["Ro‘yxatni takrorlash", "Repeat list"],
  "Включить звук": ["Ovozni yoqish", "Unmute"],
  "Выключить звук": ["Ovozni o‘chirish", "Mute"],
  "Предыдущая запись": ["Oldingi yozuv", "Previous"],
  "Следующая запись": ["Keyingi yozuv", "Next"],
  "Назад на 10 секунд": ["10 soniya orqaga", "Back 10 seconds"],
  "Вперёд на 10 секунд": ["10 soniya oldinga", "Forward 10 seconds"],
  "Настройки плеера": ["Pleyer sozlamalari", "Player settings"],
  "Закрыть плеер": ["Pleyerni yopish", "Close player"],
  "Включить тёмную тему": ["Tungi mavzu", "Dark theme"],
  "Включить светлую тему": ["Yorug‘ mavzu", "Light theme"],
  "Открыть чтеца: {0}": ["Qorini ochish: {0}", "Open reciter: {0}"],
  "{0} из {1}": ["{0} / {1}", "{0} of {1}"],
  "Это последняя запись в списке.": ["Bu ro‘yxatdagi oxirgi yozuv.", "This is the last recording in the list."],
  "Это первая запись в списке.": ["Bu ro‘yxatdagi birinchi yozuv.", "This is the first recording in the list."],
  "Таймер сна остановил чтение.": ["Uyqu taymeri tilovatni to‘xtatdi.", "The sleep timer stopped playback."],
  "Сура закончилась, таймер сна остановил чтение.": ["Sura tugadi, uyqu taymeri tilovatni to‘xtatdi.", "The surah ended and the sleep timer stopped playback."],
  "Браузер ждёт нажатия. Нажми кнопку воспроизведения в плеере.": ["Brauzer bosishni kutmoqda. Pleyerdagi tinglash tugmasini bosing.", "The browser needs a tap. Press play in the player."],
  "Нет интернета. Запись не загрузилась.": ["Internet yo‘q. Yozuv yuklanmadi.", "No internet. The recording did not load."],
  "Сервер не отдал эту запись.": ["Server bu yozuvni bermadi.", "The server did not return this recording."],
  "Попробовать ещё раз": ["Qayta urinish", "Try again"],
  "Браузер запретил сохранение. Изменение пропадёт после перезагрузки.": [
    "Brauzer saqlashga ruxsat bermadi. O‘zgarish sahifa yangilangach yo‘qoladi.",
    "The browser blocked saving. This change will be lost on reload."
  ],
  "NOOR: читать и слушать Коран": ["NOOR: Qur’on o‘qish va tinglash", "NOOR: read and listen to the Quran"]
};

const LANG_KEY = "noor-lang-v2";

/* Главный язык узбекский. Другой включается только кнопкой. */

function firstLanguage() {
  try {
    const saved = JSON.parse(localStorage.getItem(LANG_KEY));
    if (LANGS.includes(saved)) return saved;
  } catch { /* хранилище недоступно */ }

  return "uz";
}

let lang = firstLanguage();
let textLang = lang;

/* tr("Коран") → "Qur’on"; незнакомый текст возвращается как есть. */

function tr(text) {
  const entry = lang === "ru" ? null : UI[text];
  return entry ? entry[lang === "uz" ? 0 : 1] : text;
}

/* tf("Слушать: {0}", имя) */

const tf = (text, ...values) =>
  tr(text).replace(/\{(\d)\}/g, (_, index) => values[index]);

/* Выбор из [узбекский, русский, английский]. */

const pick = (values, code = lang) => values[LANGS.indexOf(code)];

/* ---------- Узбекская кириллица → латиница ---------- */

const UZ_LETTERS = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
  с: "s", т: "t", у: "u", ф: "f", х: "x", ц: "s", ч: "ch", ш: "sh",
  щ: "sh", ъ: "’", ы: "i", ь: "", э: "e", ю: "yu", я: "ya",
  ў: "o‘", қ: "q", ғ: "g‘", ҳ: "h"
};

function uzLatin(text) {
  return text.replace(/[а-яёўқғҳ]/gi, (letter, index) => {
    const lower = letter.toLowerCase();
    const before = text[index - 1] || " ";
    let result = UZ_LETTERS[lower];

    /* «е» в начале слова и после гласной читается «ye». */
    if (lower === "е" && !/[бвгджзйклмнпрстфхцчшщқғҳ]/i.test(before)) result = "ye";
    if (letter === lower) return result;

    const next = text[index + 1] || "";
    const allCaps = next !== next.toLowerCase();

    return allCaps ? result.toUpperCase() : result.charAt(0).toUpperCase() + result.slice(1);
  });
}

/* =====================================================================
   1. ДАННЫЕ
   ===================================================================== */

/*
  Запасные фотографии и флаги встроены в код.
  36 миниатюр лежат на одной картинке 6 × 6 и видны без интернета,
  пока не загрузятся оригиналы.
*/

const PHOTO_SPRITE = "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";

const FLAG_SPRITE = "UklGRi4EAABXRUJQVlA4ICIEAABQGQCdASqgADwAPs1WoU2npSOiO/deYPAZiWwBBgF+Wef+A6ebfHjfxy6SDpeWo+U+Y7f3rI26nmO/XP12dNG9ABdZ38L9jtSk/Cj3VpkItk1QY1xIFV8t3Ln1j5GblA71SVSV2yOdTDtyBzYQHVwopD52HB8nH47eLgjk73prw7MNwtTVVoTcW7Xtt9IY/uev6vc74H7+mevBrY+q60hzJNExBDUlyWJwpRAviiigybq91wB19+8sPdquVwUQvBazTolrZX25cLhOi2vOd8uMnVgAAOJXPik5SBprzxXvj23t+NsoCS2oyFMMLLnScVi7uBAGfiSSdqyDZN8NkAwE+vqK7fXYMOVz0pknmGUieUbc/e6WDATRLC5Z/rlxrLGK0M/j7YgJhm+W2P1deSIqDb+Wunv/bBzKbNSqL1XXJS62HpRP6DolCuHlXzdFhTTjw4vL4P4Yqy1Uq4xDcqeuvIVeCR3+rNDzZPkUdsLPydRVdiPkeVt+Dq01+Az8OYC4/L2UI/A+UDs33WiwGXu8q6ylO6FKmiHUeyi40jfNyLv5C58C3TLmDC7ML+hZrZpyrDwhjm1QBkwKDQBkNvY93ie84MZy/pn8KBe86Cc1gYnY/kXaZOjedtuuK4bNUWKnBHpFTzIvKt9X7uGpBh56JVZHtwWWEzezy7bHeXNj5Npnmgl7CShnNQF0He9UlYY9jFODWTETYsFSnmx/sXdFeITVnqNgZvvQJrGjdsRuKX6I/JaD75LIpqfQFqN3DojeuHgq9jmK6aqwxI0t6CIgdfY108JRr9L/mUKHla1vRgE05wQPKUGvv28UYghgDE+UyDOlg18JjDwmKmb4Os0srmTEC/IoNeNTsoi+4xWun+EbDWBM+EbATQCueFJG30ePrEP3ns7Pt+3uDO6xyktBM9r9O2eDOqiyJTFqR7rQ5vJOAaUrKTc5vlPDyhvikf4poeYAz618lMvSL67fEaoT+ibUh+WeNrohe/CTM15PH+IuoR6daBu0g4tLazbUL0FUKUwvqlq0JR1Vb9wJ/4pDWGkMG+TwTGKIIcvKi5rYVv8+zsf9wuPYsJRTfkLDx3F0J6UwH+ci+Wk9RX9QeQ6u12HZ/5i+Twh3Tl/0s8GnPql1AW93qBaowm+enxI0QN5y5I3834WzgEYrjtvJmgKKvnw3QyfO28MCkK0awJKogTsKMINCMKEbP+zCx82rUr//MUcKxG3H+2aY0w9v/T3lpVe1R9SWeT5lJfEsmbKKggPoKvN0boesaA2hrCbeehttoKJdu5sufIC41sYExuOIWtSyvKe+vCzc0FBrMMKs7a5RF9cYo4UkG+sWU5xPK9BywDUgUHfmhJ+k0cjvP2ZOfw84JT0BLDXXp5Ot5xgzrjx/baOhlUn0LsgGRO/eKyAAAA==";

const COUNTRIES = {
  uz: "Узбекистан",
  eg: "Египет",
  sa: "Саудовская Аравия",
  kw: "Кувейт",
  ma: "Марокко",
  ae: "ОАЭ",
  tr: "Турция",
  ye: "Йемен",
  om: "Оман",
  dz: "Алжир",
  sd: "Судан",
  ru: "Россия"
};

const FLAG_INDEX = { uz: 0, eg: 1, sa: 2, kw: 3, ma: 4, ae: 5, tr: 6 };

/*
  Название | по-арабски | смысл | число аятов | 1 = мекканская |
  английское название | смысл на английском | узбекское название
*/

const SURAHS = [
  "Аль-Фатиха|الفاتحة|Открывающая Коран|7|1|Al-Fatihah|The Opener|Fotiha",
  "Аль-Бакара|البقرة|Корова|286|0|Al-Baqarah|The Cow|Baqara",
  "Аль Имран|آل عمران|Семейство Имрана|200|0|Ali ’Imran|Family of Imran|Oli Imron",
  "Ан-Ниса|النساء|Женщины|176|0|An-Nisa|The Women|Niso",
  "Аль-Маида|المائدة|Трапеза|120|0|Al-Ma’idah|The Table Spread|Moida",
  "Аль-Анам|الأنعام|Скот|165|1|Al-An’am|The Cattle|An’om",
  "Аль-Араф|الأعراف|Ограды|206|1|Al-A’raf|The Heights|A’rof",
  "Аль-Анфаль|الأنفال|Трофеи|75|0|Al-Anfal|The Spoils of War|Anfol",
  "Ат-Тауба|التوبة|Покаяние|129|0|At-Tawbah|The Repentance|Tavba",
  "Юнус|يونس||109|1|Yunus|Jonah|Yunus",
  "Худ|هود||123|1|Hud||Hud",
  "Юсуф|يوسف||111|1|Yusuf|Joseph|Yusuf",
  "Ар-Раад|الرعد|Гром|43|0|Ar-Ra’d|The Thunder|Ra’d",
  "Ибрахим|إبراهيم||52|1|Ibrahim|Abraham|Ibrohim",
  "Аль-Хиджр|الحجر||99|1|Al-Hijr|The Rocky Tract|Hijr",
  "Ан-Нахль|النحل|Пчелы|128|1|An-Nahl|The Bee|Nahl",
  "Аль-Исра|الإسراء|Ночной перенос|111|1|Al-Isra|The Night Journey|Isro",
  "Аль-Кахф|الكهف|Пещера|110|1|Al-Kahf|The Cave|Kahf",
  "Марьям|مريم||98|1|Maryam|Mary|Maryam",
  "Та Ха|طه||135|1|Taha||Toha",
  "Аль-Анбия|الأنبياء|Пророки|112|1|Al-Anbya|The Prophets|Anbiyo",
  "Аль-Хадж|الحج|Паломничество|78|0|Al-Hajj|The Pilgrimage|Haj",
  "Аль-Муминун|المؤمنون|Верующие|118|1|Al-Mu’minun|The Believers|Mu’minun",
  "Ан-Нур|النور|Свет|64|0|An-Nur|The Light|Nur",
  "Аль-Фуркан|الفرقان|Различение|77|1|Al-Furqan|The Criterion|Furqon",
  "Аш-Шуара|الشعراء|Поэты|227|1|Ash-Shu’ara|The Poets|Shuaro",
  "Ан-Намль|النمل|Муравьи|93|1|An-Naml|The Ant|Naml",
  "Аль-Касас|القصص|Рассказ|88|1|Al-Qasas|The Stories|Qasas",
  "Аль-Анкабут|العنكبوت|Паук|69|1|Al-’Ankabut|The Spider|Ankabut",
  "Ар-Рум|الروم|Римляне|60|1|Ar-Rum|The Romans|Rum",
  "Лукман|لقمان||34|1|Luqman||Luqmon",
  "Ас-Саджда|السجدة|Земной поклон|30|1|As-Sajdah|The Prostration|Sajda",
  "Аль-Ахзаб|الأحزاب|Союзники|73|0|Al-Ahzab|The Combined Forces|Ahzob",
  "Саба|سبأ||54|1|Saba|Sheba|Saba’",
  "Фатыр|فاطر|Творец|45|1|Fatir|Originator|Fotir",
  "Я Син|يس||83|1|Ya-Sin||Yosin",
  "Ас-Саффат|الصافات|Выстроившиеся в ряды|182|1|As-Saffat|Those who set the Ranks|Soffot",
  "Сад|ص||88|1|Sad||Sod",
  "Аз-Зумар|الزمر|Толпы|75|1|Az-Zumar|The Troops|Zumar",
  "Гафир|غافر|Прощающий|85|1|Ghafir|The Forgiver|G‘ofir",
  "Фуссилят|فصلت|Разъяснены|54|1|Fussilat|Explained in Detail|Fussilat",
  "Аш-Шура|الشورى|Совет|53|1|Ash-Shuraa|The Consultation|Shuro",
  "Аз-Зухруф|الزخرف|Украшения|89|1|Az-Zukhruf|The Ornaments of Gold|Zuxruf",
  "Ад-Духан|الدخان|Дым|59|1|Ad-Dukhan|The Smoke|Duxon",
  "Аль-Джасия|الجاثية|Коленопреклоненные|37|1|Al-Jathiyah|The Crouching|Josiya",
  "Аль-Ахкаф|الأحقاف|Барханы|35|1|Al-Ahqaf|The Wind-Curved Sandhills|Ahqof",
  "Мухаммад|محمد||38|0|Muhammad||Muhammad",
  "Аль-Фатх|الفتح|Победа|29|0|Al-Fath|The Victory|Fath",
  "Аль-Худжурат|الحجرات|Комнаты|18|0|Al-Hujurat|The Rooms|Hujurot",
  "Каф|ق||45|1|Qaf||Qof",
  "Аз-Зарият|الذاريات|Рассеивающие прах|60|1|Adh-Dhariyat|The Winnowing Winds|Zoriyot",
  "Ат-Тур|الطور|Гора|49|1|At-Tur|The Mount|Tur",
  "Ан-Наджм|النجم|Звезда|62|1|An-Najm|The Star|Najm",
  "Аль-Камар|القمر|Месяц|55|1|Al-Qamar|The Moon|Qamar",
  "Ар-Рахман|الرحمن|Милостивый|78|0|Ar-Rahman|The Beneficent|Rohman",
  "Аль-Вакиа|الواقعة|Событие|96|1|Al-Waqi’ah|The Inevitable|Voqi’a",
  "Аль-Хадид|الحديد|Железо|29|0|Al-Hadid|The Iron|Hadid",
  "Аль-Муджадиля|المجادلة|Препирающаяся|22|0|Al-Mujadila|The Pleading Woman|Mujodala",
  "Аль-Хашр|الحشر|Сбор|24|0|Al-Hashr|The Exile|Hashr",
  "Аль-Мумтахана|الممتحنة|Испытуемая|13|0|Al-Mumtahanah|She that is to be examined|Mumtahana",
  "Ас-Сафф|الصف|Ряды|14|0|As-Saf|The Ranks|Saff",
  "Аль-Джумуа|الجمعة|Собрание|11|0|Al-Jumu’ah|The Congregation, Friday|Jumu’a",
  "Аль-Мунафикун|المنافقون|Лицемеры|11|0|Al-Munafiqun|The Hypocrites|Munofiqun",
  "Ат-Тагабун|التغابن|Взаимное обделение|18|0|At-Taghabun|The Mutual Disillusion|Tag‘obun",
  "Ат-Таляк|الطلاق|Развод|12|0|At-Talaq|The Divorce|Taloq",
  "Ат-Тахрим|التحريم|Запрещение|12|0|At-Tahrim|The Prohibition|Tahrim",
  "Аль-Мульк|الملك|Власть|30|1|Al-Mulk|The Sovereignty|Mulk",
  "Аль-Калям|القلم|Письменная трость|52|1|Al-Qalam|The Pen|Qalam",
  "Аль-Хакка|الحاقة|Неминуемое|52|1|Al-Haqqah|The Reality|Haqqa",
  "Аль-Мааридж|المعارج|Ступени|44|1|Al-Ma’arij|The Ascending Stairways|Maorij",
  "Нух|نوح||28|1|Nuh|Noah|Nuh",
  "Аль-Джинн|الجن|Джинны|28|1|Al-Jinn|The Jinn|Jin",
  "Аль-Муззаммиль|المزمل|Закутавшийся|20|1|Al-Muzzammil|The Enshrouded One|Muzzammil",
  "Аль-Муддассир|المدثر|Завернувшийся|56|1|Al-Muddaththir|The Cloaked One|Muddassir",
  "Аль-Кыяма|القيامة|Воскресение|40|1|Al-Qiyamah|The Resurrection|Qiyomat",
  "Аль-Инсан|الإنسان|Человек|31|0|Al-Insan|The Man|Inson",
  "Аль-Мурсалят|المرسلات|Посылаемые|50|1|Al-Mursalat|The Emissaries|Mursalot",
  "Ан-Наба|النبأ|Весть|40|1|An-Naba|The Tidings|Naba’",
  "Ан-Назиат|النازعات|Исторгающие|46|1|An-Nazi’at|Those who drag forth|Nozi’ot",
  "Абаса|عبس|Нахмурился|42|1|’Abasa|He Frowned|Abasa",
  "Ат-Таквир|التكوير|Скручивание|29|1|At-Takwir|The Overthrowing|Takvir",
  "Аль-Инфитар|الانفطار|Раскалывание|19|1|Al-Infitar|The Cleaving|Infitor",
  "Аль-Мутаффифин|المطففين|Обвешивающие|36|1|Al-Mutaffifin|The Defrauding|Mutoffifun",
  "Аль-Иншикак|الانشقاق|Разверзнется|25|1|Al-Inshiqaq|The Sundering|Inshiqoq",
  "Аль-Бурудж|البروج|Созвездия|22|1|Al-Buruj|The Mansions of the Stars|Buruj",
  "Ат-Тарик|الطارق|Ночной путник|17|1|At-Tariq|The Nightcommer|Toriq",
  "Аль-Аля|الأعلى|Всевышний|19|1|Al-A’la|The Most High|A’lo",
  "Аль-Гашия|الغاشية|Покрывающее|26|1|Al-Ghashiyah|The Overwhelming|G‘oshiya",
  "Аль-Фаджр|الفجر|Заря|30|1|Al-Fajr|The Dawn|Fajr",
  "Аль-Баляд|البلد|Город|20|1|Al-Balad|The City|Balad",
  "Аш-Шамс|الشمس|Солнце|15|1|Ash-Shams|The Sun|Shams",
  "Аль-Лейль|الليل|Ночь|21|1|Al-Layl|The Night|Layl",
  "Ад-Духа|الضحى|Утро|11|1|Ad-Duhaa|The Morning Hours|Zuho",
  "Аш-Шарх|الشرح|Раскрытие|8|1|Ash-Sharh|The Relief|Sharh",
  "Ат-Тин|التين|Смоковница|8|1|At-Tin|The Fig|Tiyn",
  "Аль-Аляк|العلق|Сгусток крови|19|1|Al-’Alaq|The Clot|Alaq",
  "Аль-Кадр|القدر|Предопределение|5|1|Al-Qadr|The Power|Qadr",
  "Аль-Баййина|البينة|Ясное знамение|8|0|Al-Bayyinah|The Clear Proof|Bayyina",
  "Аз-Зальзаля|الزلزلة|Сотрясение|8|0|Az-Zalzalah|The Earthquake|Zalzala",
  "Аль-Адият|العاديات|Скачущие|11|1|Al-’Adiyat|The Courser|Odiyot",
  "Аль-Кариа|القارعة|Великое бедствие|11|1|Al-Qari’ah|The Calamity|Qori’a",
  "Ат-Такасур|التكاثر|Страсть к приумножению|8|1|At-Takathur|The Rivalry in world increase|Takosur",
  "Аль-Аср|العصر|Предвечернее время|3|1|Al-’Asr|The Declining Day|Asr",
  "Аль-Хумаза|الهمزة|Хулитель|9|1|Al-Humazah|The Traducer|Humaza",
  "Аль-Филь|الفيل|Слон|5|1|Al-Fil|The Elephant|Fil",
  "Курайш|قريش|Курейшиты|4|1|Quraysh||Quraysh",
  "Аль-Маун|الماعون|Мелочь|7|1|Al-Ma’un|The Small kindnesses|Mo’un",
  "Аль-Каусар|الكوثر|Изобилие|3|1|Al-Kawthar|The Abundance|Kavsar",
  "Аль-Кафирун|الكافرون|Неверующие|6|1|Al-Kafirun|The Disbelievers|Kofirun",
  "Ан-Наср|النصر|Помощь|3|0|An-Nasr|The Divine Support|Nasr",
  "Аль-Масад|المسد|Пальмовые волокна|5|1|Al-Masad|The Palm Fiber|Masad",
  "Аль-Ихляс|الإخلاص|Очищение веры|4|1|Al-Ikhlas|The Sincerity|Ixlos",
  "Аль-Фаляк|الفلق|Рассвет|5|1|Al-Falaq|The Daybreak|Falaq",
  "Ан-Нас|الناس|Люди|6|1|An-Nas|Mankind|Nos"
].map((line, index) => {
  const [ru, arabic, meaningRu, ayahs, meccan, en, meaningEn, uz] = line.split("|");

  return {
    id: index + 1,
    names: [uz, ru, en],
    get name() { return pick(this.names); },
    get meaning() { return pick(["", meaningRu, meaningEn]); },
    meanings: `${meaningRu} ${meaningEn}`,
    arabic,
    ayahs: Number(ayahs),
    meccan: meccan === "1"
  };
});

const ALL_SURAHS = SURAHS.map(surah => surah.id);

/* Начало каждого джуза: [номер суры, номер аята]. */

const JUZ_STARTS = [
  [1, 1], [2, 142], [2, 253], [3, 93], [4, 24],
  [4, 148], [5, 82], [6, 111], [7, 88], [8, 41],
  [9, 93], [11, 6], [12, 53], [15, 1], [17, 1],
  [18, 75], [21, 1], [23, 1], [25, 21], [27, 56],
  [29, 46], [33, 31], [36, 28], [39, 32], [41, 47],
  [46, 1], [51, 31], [58, 1], [67, 1], [78, 1]
];

/*
  Чтецы: [id, имя, страна, записи].
  Запись: [название, адрес]. Первая запись играет по умолчанию.
  Порядок строк совпадает со встроенными фотографиями, не переставляй их.
*/

const MP3QURAN = "https://cdn.mp3quran.net/audio/";
const WAY2QURAN = "https://media.way2quran.com/";
const HAFS = "Хафс";
const WARSH = "Варш";

/* Имена: id → [английское, узбекское]. */

const RECITER_NAMES = {
  "21196": ["Alijon Qori", "Alijon qori"],
  "112": ["Muhammad Siddiq al-Minshawi", "Muhammad Siddiq Minshoviy"],
  "51": ["Abdul Basit Abdus Samad", "Abdulbosit Abdussamad"],
  "118": ["Mahmoud Khalil al-Husary", "Mahmud Xalil Husoriy"],
  "121": ["Mahmoud Ali al-Banna", "Mahmud Ali Banno"],
  "92": ["Yasser ad-Dussary", "Yosir Dusariy"],
  "54": ["Abdurrahman as-Sudais", "Abdurrahmon Sudays"],
  "31": ["Saud ash-Shuraim", "Saud Shuraym"],
  "102": ["Maher al-Muaiqly", "Mohir Muayqliy"],
  "30": ["Saad al-Ghamdi", "Sa’d G‘omidiy"],
  "5": ["Ahmad al-Ajmi", "Ahmad Ajmiy"],
  "107": ["Muhammad al-Luhaidan", "Muhammad Luhaydon"],
  "74": ["Ali al-Hudhaify", "Ali Huzayfiy"],
  "123": ["Mishary Rashid Alafasy", "Mishoriy Roshid Afosiy"],
  "83": ["Fahad al-Kandari", "Fahd Kandariy"],
  "259": ["Ahmad an-Nufais", "Ahmad Nufays"],
  "202": ["Abdullah al-Kandari", "Abdulloh Kandariy"],
  "80": ["Omar al-Kazabri", "Umar Qazabriy"],
  "16": ["Laayoun el-Kouchi", "Al-Uyun Kushiy"],
  "207": ["Youssef Edghouch", "Yusuf Edgush"],
  "21204": ["Mustapha Gharbi", "Mustafo G‘arbiy"],
  "46": ["Salah Bukhatir", "Saloh Buxotir"],
  "24": ["Khalifa at-Tunaiji", "Xalifa Tunayjiy"],
  "57": ["Abdullah al-Buraimi", "Abdulloh Buraymiy"],
  "osama-al-safi": ["Osama as-Safi", "Usoma Sofiy"],
  "ilhan-tok": ["Ilhan Tok", "Ilhan Tok"],
  "ishak-danis": ["İshak Danış", "Ishoq Danish"],
  "tayyar-altikulac": ["Tayyar Altıkulaç", "Tayyor Oltiqulach"],
  "fatih-collak": ["Fatih Çollak", "Fotih Cho‘llak"],
  "4": ["Abu Bakr ash-Shatri", "Abu Bakr Shotiriy"],
  "1": ["Ibrahim al-Akhdar", "Ibrohim Axzar"],
  "17": ["Tawfeeq as-Sayegh", "Tavfiq Soyig‘"],
  "20": ["Khalid al-Jalil", "Xolid Jalil"],
  "43": ["Salah al-Budair", "Saloh Budayr"],
  "49": ["Abdul Bari ath-Thubaity", "Abdulboriy Subaytiy"],
  "59": ["Abdullah al-Matrood", "Abdulloh Matrud"],
  "60": ["Abdullah Basfar", "Abdulloh Basfar"],
  "67": ["Abdul Muhsin al-Qasim", "Abdulmuhsin Qosim"],
  "76": ["Ali Jaber", "Ali Jobir"],
  "86": ["Nasser al-Qatami", "Nosir Qatomiy"],
  "89": ["Hani ar-Rifai", "Honiy Rifoiy"],
  "109": ["Muhammad Ayyub", "Muhammad Ayyub"],
  "217": ["Bandar Baleela", "Bandar Balila"],
  "108": ["Muhammad al-Muhaisny", "Muhammad Muhaysiniy"],
  "110": ["Muhammad Salih Alim Shah", "Muhammad Solih Olimshoh"],
  "160": ["Adel al-Kalbani", "Odil Kalboniy"],
  "106": ["Muhammad at-Tablawi", "Muhammad Tablaviy"],
  "111": ["Muhammad Jibreel", "Muhammad Jibril"],
  "125": ["Mustafa Ismail", "Mustafo Ismoil"],
  "253": ["Islam Sobhi", "Islom Subhiy"],
  "163": ["Hatem Farid", "Hotim Farid"],
  "12": ["Idris Abkar", "Idris Abkar"],
  "21199": ["Abdelmoujib Benkirane", "Abdulmujib Benkiron"],
  "81": ["Fares Abbad", "Foris Abbod"],
  "219": ["Wadee al-Yamani", "Vodi’ Yamaniy"],
  "231": ["Hazza al-Balushi", "Hazzo’ Balushiy"],
  "14": ["Yassin al-Jazairi", "Yosin Jazoiriy"],
  "13": ["Alzain Muhammad Ahmad", "Zayn Muhammad Ahmad"],
  "138": ["Noreen Muhammad Siddiq", "Nurin Muhammad Siddiq"],
  "21200": ["Muhammad Dibirov", "Muhammad Dibirov"]
};

const RECITERS = [
  ["21196", "Алиджон кори", "uz", [[HAFS, "alijon-hamdan/r1"]]],

  ["112", "Мухаммад Сиддик аль-Миншави", "eg", [
    ["Мураттал", "muhammad-minshawi/r1"],
    ["Мураттал, 1967 год", "muhammad-minshawi/r4"],
    ["Муджаввад", "muhammad-minshawi/r2"],
    ["Учебная запись", "muhammad-minshawi/r3"]
  ]],
  ["51", "Абдуль-Басит Абдус-Самад", "eg", [
    ["Мураттал", "abdulbasit-abdulsamad/r3"],
    ["Муджаввад", "abdulbasit-abdulsamad/r1"],
    ["Мураттал, Варш", "abdulbasit-abdulsamad/r2"]
  ]],
  ["118", "Махмуд Халиль аль-Хусари", "eg", [
    ["Мураттал", "mahmoud-husary/r1"],
    ["Муджаввад", "mahmoud-husary/r2"],
    ["Учебная запись", "mahmoud-husary/r6"],
    ["Мураттал, Варш", "mahmoud-husary/r3"],
    ["Мураттал, Калун", "mahmoud-husary/r5"],
    ["Мураттал, ад-Дури", "mahmoud-husary/r4"]
  ]],
  ["121", "Махмуд Али аль-Банна", "eg", [
    ["Мураттал", "mahmoud-banna/r1"],
    ["Муджаввад", "mahmoud-banna/r2"]
  ]],

  ["92", "Ясир ад-Досари", "sa", [[HAFS, "yasser-dosari/r1"]]],
  ["54", "Абдуррахман ас-Судайс", "sa", [[HAFS, "abdulrahman-sudais/r1"]]],
  ["31", "Сауд аш-Шурайм", "sa", [[HAFS, "saud-shuraim/r1"]]],
  ["102", "Махер аль-Муайкли", "sa", [
    ["Мураттал", "maher-muaiqly/r1"],
    ["Муджаввад", "maher-muaiqly/r3"]
  ]],
  ["30", "Саад аль-Гамиди", "sa", [[HAFS, "saad-ghamdi/r1"]]],
  ["5", "Ахмад аль-Аджми", "sa", [[HAFS, "ahmad-ajmi/r1"]]],
  ["107", "Мухаммад аль-Лухайдан", "sa", [[HAFS, "muhammad-luhaidan/r1"]]],
  ["74", "Али аль-Хузайфи", "sa", [
    ["Хафс", "ali-hudhaifi/r1"],
    ["Шуба", "ali-hudhaifi/r3"],
    ["Калун", "ali-hudhaifi/r2"]
  ]],

  ["123", "Мишари Рашид аль-Афаси", "kw", [[HAFS, "mishary-alafasy/r1"]]],
  ["83", "Фахад аль-Кандари", "kw", [[HAFS, "fahad-kandari/r1"]]],
  ["259", "Ахмад ан-Нафис", "kw", [[HAFS, "ahmad-nufais/r1"]]],
  ["202", "Абдуллах аль-Кандари", "kw", [[HAFS, "abdullah-kandari/r1"]]],

  ["80", "Омар аль-Казабри", "ma", [[WARSH, "omar-kazabri/r1"]]],
  ["16", "Аль-Аюн аль-Куши", "ma", [[WARSH, "laayoun-kouchi/r1"]]],
  ["207", "Юсуф Эдгуш", "ma", [[HAFS, "youssef-edghouch/r1"]]],
  ["21204", "Мустафа аль-Гарби", "ma", [[WARSH, "mustapha-gharbi/r1"]]],

  ["46", "Салах Бухатир", "ae", [[HAFS, "salah-bukhatir/r1"]]],
  ["24", "Халифа ат-Тунайджи", "ae", [[HAFS, "khalifa-tunaiji/r1"]]],
  ["57", "Абдуллах аль-Бурайми", "ae", [[HAFS, "abdullah-buraimi/r1"]]],
  ["osama-al-safi", "Усама ас-Сафи", "ae", [
    [HAFS, WAY2QURAN + "osama-al-safi/hafs-an-asim"]
  ]],

  ["ilhan-tok", "Ильхан Ток", "tr", [
    [HAFS, WAY2QURAN + "al-han-twk/hafs-an-asim"]
  ]],
  ["ishak-danis", "Исхак Даныш", "tr", [
    [HAFS, WAY2QURAN + "isaac-danish/hafs-an-asim"]
  ]],
  ["tayyar-altikulac", "Тайяр Алтыкулач", "tr", [
    [HAFS, WAY2QURAN + "tayyar-altikulac/hafs-an-asim"]
  ]],
  ["fatih-collak", "Фатих Чоллак", "tr", [
    [HAFS, WAY2QURAN + "fatih-gulak/hafs-an-asim"]
  ]],

  /* Ниже чтецы без фотографии. Чтобы добавить фото, впиши адрес в PHOTOS. */

  ["4", "Абу Бакр аш-Шатри", "sa", [[HAFS, "abubakr-shatri/r1"]]],
  ["1", "Ибрахим аль-Ахдар", "sa", [[HAFS, "ibrahim-akhdar/r1"]]],
  ["17", "Тауфик ас-Саиг", "sa", [[HAFS, "tawfeeq-sayegh/r1"]]],
  ["20", "Халид аль-Джалиль", "sa", [[HAFS, "khalid-jalil/r1"]]],
  ["43", "Салах аль-Будайр", "sa", [[HAFS, "salah-budair/r1"]]],
  ["49", "Абдуль-Бари ас-Субайти", "sa", [[HAFS, "abdulbari-thubaiti/r1"]]],
  ["59", "Абдуллах аль-Матруд", "sa", [[HAFS, "abdullah-matrood/r1"]]],
  ["60", "Абдуллах Басфар", "sa", [[HAFS, "abdullah-basfar/r1"]]],
  ["67", "Абдуль-Мухсин аль-Касим", "sa", [[HAFS, "abdulmohsen-qasim/r1"]]],
  ["76", "Али Джабир", "sa", [[HAFS, "ali-jaber/r1"]]],
  ["86", "Насир аль-Катами", "sa", [[HAFS, "nasser-qatami/r1"]]],
  ["89", "Хани ар-Рифаи", "sa", [[HAFS, "hani-rifai/r1"]]],
  ["109", "Мухаммад Айюб", "sa", [
    ["Мураттал", "muhammad-ayyub/r1"],
    ["Избранное чтение", "muhammad-ayyub/r2"]
  ]],
  ["217", "Бандар Балиля", "sa", [[HAFS, "bandar-baleela/r1"]]],
  ["108", "Мухаммад аль-Мухайсини", "sa", [[HAFS, "muhammad-muhaisni/r1"]]],
  ["110", "Мухаммад Салих Алим Шах", "sa", [[HAFS, "muhammad-shah/r1"]]],
  ["160", "Адиль аль-Кальбани", "sa", [[HAFS, "adel-kalbani/r1"]]],

  ["106", "Мухаммад ат-Таблави", "eg", [
    ["Мураттал", "muhammad-tablawi/r1"],
    ["Муджаввад", "muhammad-tablawi/r2"]
  ]],
  ["111", "Мухаммад Джибриль", "eg", [[HAFS, "muhammad-jibreel/r1"]]],
  ["125", "Мустафа Исмаил", "eg", [
    ["Мураттал", "mustafa-ismail/r1"],
    ["Муджаввад", "mustafa-ismail/r2"]
  ]],
  ["253", "Ислам Субхи", "eg", [[HAFS, "islam-sobhi/r1"]]],
  ["163", "Хатим Фарид", "eg", [[HAFS, "hatem-waer/r1"]]],

  ["12", "Идрис Абкар", "ae", [[HAFS, "idrees-abkar/r1"]]],
  ["21199", "Абдульмуджиб Бенкиран", "ma", [[WARSH, "abdelmoujib-benkirane/r1"]]],
  ["81", "Фарис Аббад", "ye", [[HAFS, "fares-abbad/r1"]]],
  ["219", "Вади аль-Ямани", "ye", [[HAFS, "wadee-yamani/r1"]]],
  ["231", "Хазза аль-Балуши", "om", [[HAFS, "hazza-balushi/r1"]]],
  ["14", "Ясин аль-Джазаири", "dz", [[WARSH, "yassen-jazairi/r1"]]],
  ["13", "Аз-Зейн Мухаммад Ахмад", "sd", [[HAFS, "zain-ahmad/r1"]]],
  ["138", "Нурин Мухаммад Сиддик", "sd", [["Ад-Дури", "noreen-siddiq/r1"]]],
  ["21200", "Мухаммад Дибиров", "ru", [[HAFS, "muhammad-dibirov/r1"]]]
].map(([id, name, country, editions], photo) => ({
  id,
  names: [RECITER_NAMES[id][1], name, RECITER_NAMES[id][0]],
  get name() { return pick(this.names); },
  country,
  /* На общей картинке только первые 29 чтецов. */
  photo: photo < 29 ? photo : null,
  editions: editions.map(([title, path]) => ({
    title,
    server: (path.startsWith("https://") ? path : MP3QURAN + path) + "/"
  })),
  surahs: ALL_SURAHS
}));

const BY_ID = new Map(RECITERS.map(reciter => [reciter.id, reciter]));

/*
  Неполные записи. Список важен: если суры нет, сервер mp3quran
  молча отдаёт её в исполнении другого чтеца.
*/

function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

BY_ID.get("83").surahs = [
  1, 2, 6, 12, 14, 17, 18, 19, 22, 23, 30, 31, 36, 42,
  ...range(51, 64), ...range(66, 114)
];

BY_ID.get("207").surahs = [
  1, 3, 55, 67, 71, 73, 75, 78, 82, 85, 87, 88, 90, 91, 92, 100,
  ...range(105, 114)
];

BY_ID.get("57").surahs = [
  1, 19, 23, 24, 25, 31, 32, 36, 49, 50, 55, ...range(57, 114)
];

BY_ID.get("253").surahs = ALL_SURAHS.filter(id =>
  ![37, 39, 40, 45, 65].includes(id));

BY_ID.get("231").surahs = [
  1, 6, 8, ...range(12, 15), ...range(17, 22), 25, ...range(29, 32),
  ...range(34, 47), ...range(49, 57), 61, 63, ...range(67, 114)
];

BY_ID.get("21200").surahs = [
  2, 12, 13, 17, 18, 19, 20, 24, 26, 27, 31, 32, 36, 37, 41, 44, 53, 55, 56,
  67, 70, 72, 76, 79
];

/*
  Оригинальные фотографии: имя файла на way2quran или полный адрес.
  Для широкого кадра задано, как кадрировать: [адрес, высота %, x %, y %].
*/

const PHOTOS = {
  "112": "muhammad-siddiq-al-minshawi.jpg",
  "51": "abdul-basit-abdul-samad.jpg",
  "118": "mahmoud-khalil-al-hosary.jpg",
  "121": "mahmoud-ali-al-banna.jpg",
  "92": "yasser-al-dosary.jpg",
  "54": "abdul-rahman-al-sudais.jpg",
  "31": "saud-al-shuraim.jpg",
  "102": "maher-almaikulai.jpg",
  "30": "saad-al-ghamdi.jpg",
  "5": "ahmed-al-agamy.jpg",
  "107": "mohamed-ellhidan.jpg",
  "74": "ali-abdul-rahman-al-hudhaifi.jpg",
  "123": "mishary-alafasy.webp",
  "83": "fahd-al-kandari.jpg",
  "259": "ahmed-al-nafis.jpg",
  "202": "abdullah-al-kandari.jpg",
  "80": "omar-al-qazabri.jpg",
  "16": "al-uyoun-al-kushi.jpg",
  "207": "youssef-al-daghouch.jpg",
  "21204": "mustafa-gharbi.png",
  "46": "salah-boukhatir.jpg",
  "24": "khalifa-al-taniji.jpg",
  "57": "abdullah-al-buraimi.jpg",
  "osama-al-safi": "osama-al-safi.jpg",
  "ilhan-tok": "al-han-twk.jpg",
  "ishak-danis": "isaac-danish.jpg",
  "tayyar-altikulac": "tayyar-altikulac.jpg",
  "fatih-collak": "fatih-gulak.png",

  "21196": ["https://i.ytimg.com/vi/HQzK4jAxVdE/maxresdefault.jpg", 100, 0, 50]
};

/* Текст суры с переводом. Второй адрес запасной. */

const TEXT_SOURCES = [
  "https://cdn.jsdelivr.net/npm/quran-json@3.1.2/dist/chapters/",
  "https://unpkg.com/quran-json@3.1.2/dist/chapters/"
];

const BISMILLAH = "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ";

/* =====================================================================
   2. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
   ===================================================================== */

const $ = id => document.getElementById(id);
const content = $("content");
const audio = $("audio");

const ICONS = {
  play: ["solid", "M8 5.5v13l10.5-6.5z"],
  pause: ["solid", "M7.5 5.5h2.5v13H7.5zM14 5.5h2.5v13H14z"],
  previous: ["solid", "M18 6v12l-9-6zM6 6v12"],
  next: ["solid", "M6 6v12l9-6zM18 6v12"],
  back: ["", "M4 5v5h5M4.6 10A8 8 0 1 1 4 13"],
  forward: ["", "M20 5v5h-5M19.4 10A8 8 0 1 0 20 13"],
  heart: ["", "M12 20S4 15 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15 12 20 12 20z"],
  close: ["", "M6 6l12 12M18 6L6 18"],
  more: ["solid", "M5 11.2h1.6v1.6H5zM11.2 11.2h1.6v1.6h-1.6zM17.4 11.2H19v1.6h-1.6z"],
  repeat: ["", "M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4v-1"],
  volume: ["", "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"],
  muted: ["", "M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"],
  sun: ["", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"],
  moon: ["", "M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"],
  search: ["", "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20"],
  book: ["", "M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13"],
  left: ["", "M14.5 5.5L8 12l6.5 6.5"],
  right: ["", "M9.5 5.5L16 12l-6.5 6.5"],
  copy: ["", "M9 9h10v11H9zM15 9V4H5v11h4"],
  external: ["", "M14 5h5v5M19 5l-8 8M10 6H6v12h12v-4"],
  share: ["", "M9.5 14.5l5-5M8 11l-2 2a3.9 3.9 0 0 0 5.5 5.5l2-2M16 13l2-2a3.9 3.9 0 0 0-5.5-5.5l-2 2"]
};

function icon(name) {
  const [kind, path] = ICONS[name];
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const shape = document.createElementNS(ns, "path");

  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", `icon ${kind}`);
  svg.setAttribute("aria-hidden", "true");
  shape.setAttribute("d", path);
  svg.append(shape);

  return svg;
}

/*
  h("div", { class: "x", onclick: fn }, "текст", узел)
  Текст и подписи сразу переводятся на выбранный язык.
*/

function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);

  Object.entries(props).forEach(([key, value]) => {
    if (value === null || value === undefined || value === false) return;

    if (key.startsWith("on")) {
      node.addEventListener(key.slice(2), value);
    } else {
      node.setAttribute(key, value === true ? "" : tr(value));
    }
  });

  if (tag === "button" && !props.type) node.type = "button";

  node.append(...children.flat()
    .filter(child => child || child === 0)
    .map(child => typeof child === "string" ? tr(child) : child));

  return node;
}

function setIcon(node, name, label) {
  node.replaceChildren(icon(name));
  node.dataset.label = label;
  node.setAttribute("aria-label", tr(label));
  node.title = tr(label);
}

function readStorage(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function saveStorage(key, value, silent = false) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    if (!silent) {
      notify("Браузер запретил сохранение. Изменение пропадёт после перезагрузки.");
    }
  }
}

let messageTimer;

function notify(text, actionText, action) {
  const box = $("message");

  clearTimeout(messageTimer);
  box.replaceChildren(h("span", {}, text));

  if (action) {
    box.append(h("button", {
      onclick() {
        box.hidden = true;
        action();
      }
    }, actionText));
  }

  box.hidden = false;
  messageTimer = setTimeout(() => { box.hidden = true; }, 5000);
}

/* Слова: узбекское | три русские формы | две английские. */

function plural(number, words) {
  const [uz, one, few, many, enOne, enMany] = words.split("|");
  const tens = number % 100;
  const ones = number % 10;

  if (lang === "uz") return `${number} ${uz}`;
  if (lang === "en") return `${number} ${number === 1 ? enOne : enMany}`;

  return `${number} ${
    tens > 10 && tens < 20 ? many :
    ones === 1 ? one :
    ones > 1 && ones < 5 ? few : many
  }`;
}

const surahsCount = number => plural(number, "sura|сура|суры|сур|surah|surahs");
const ayahsCount = number => plural(number, "oyat|аят|аята|аятов|ayah|ayahs");
const recitersCount = number => plural(number, "qori|чтец|чтеца|чтецов|reciter|reciters");

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";

  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor(total / 60) % 60;
  const rest = String(total % 60).padStart(2, "0");

  return hours
    ? `${hours}:${String(minutes).padStart(2, "0")}:${rest}`
    : `${minutes}:${rest}`;
}

/* ---------- Поиск: кириллица и латиница ---------- */

function normalize(text) {
  return String(text)
    .toLocaleLowerCase("ru")
    .replaceAll("ё", "е")
    .replace(/[^a-zа-я0-9]/g, "");
}

/* Арабский текст без огласовок: «الْكَهْف» и «الكهف» совпадают. */

function bareArabic(text) {
  return String(text)
    .replace(/[^\u0621-\u064A\u0671]/g, "")
    .replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627")
    .replace(/\u0649/g, "\u064A")
    .replace(/\u0640/g, "");
}

const LATIN = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ж: "j", з: "z", и: "i",
  й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s",
  т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sh",
  ъ: "", ы: "i", ь: "", э: "e"
};

/* Приводит разные способы записи к одному: Kahf = Кахф, Baqara = Бакара. */

function latinKey(text) {
  return normalize(text)
    .replace(/(^|[ьъаеиоуыэюя])я/g, "$1ia")
    .replace(/(^|[ьъаеиоуыэюя])ю/g, "$1iu")
    .replace(/я/g, "a")
    .replace(/ю/g, "u")
    .replace(/[а-я]/g, letter => LATIN[letter] ?? "")
    .replace(/kh|x/g, "h")
    .replace(/gh/g, "g")
    .replace(/th/g, "t")
    .replace(/dh/g, "d")
    .replace(/dj/g, "j")
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/q/g, "k")
    .replace(/w/g, "v")
    .replace(/[ye]/g, "i")
    .replace(/o/g, "a")
    .replace(/(.)\1+/g, "$1");
}

function matches(text, query) {
  const plain = normalize(query);
  if (!plain) return true;
  if (normalize(text).includes(plain)) return true;

  const latin = latinKey(query);
  return /[a-z]/.test(plain) && latin.length > 1 && latinKey(text).includes(latin);
}

function surahMatches(surah, query) {
  const plain = normalize(query);
  const arabic = bareArabic(query);

  if (arabic) return bareArabic(surah.arabic).includes(arabic);
  if (!plain) return true;
  if (/^\d+$/.test(plain)) return String(surah.id) === plain;

  return surah.names.some(name => matches(name, query)) ||
    normalize(surah.meanings).includes(plain);
}

/* ---------- Фотографии и флаги ---------- */

document.documentElement.style.setProperty(
  "--portraits",
  `url("data:image/webp;base64,${PHOTO_SPRITE}")`
);

document.documentElement.style.setProperty(
  "--flags",
  `url("data:image/webp;base64,${FLAG_SPRITE}")`
);

const photoRequests = new Map();

/*
  Своё фото: положи файл в папку photos рядом с index.html.
  Имя файла: английское имя чтеца, например photos/muhammad-jibreel.jpg.
  Такое фото важнее всех остальных.
*/

const photoFile = reciter => "photos/" + reciter.names[2]
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replaceAll("ı", "i")
  .toLowerCase()
  .replace(/[^a-z]+/g, "-") + ".jpg";

/* Одно и то же фото с разных серверов: какой ответит первым, тот и нужен. */

function photoAddresses(source) {
  if (source.startsWith("https://")) return [source];

  const path = `media.way2quran.com/imgs/${source}`;

  return [
    `https://wsrv.nl/?url=${encodeURIComponent(path)}&w=480&h=480&fit=cover&output=webp&q=85`,
    `https://i0.wp.com/${path}?w=480`,
    `https://${path}`
  ];
}

function tryImage(address) {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.referrerPolicy = "no-referrer";
    image.alt = "";
    image.onload = () => image.naturalWidth >= 96 ? resolve(image) : reject();
    image.onerror = reject;
    image.src = address;
  });
}

/* Следующий сервер подключается через 1,5 секунды или сразу после ошибки. */

function fastestImage(addresses) {
  return new Promise((resolve, reject) => {
    let next = 0;
    let failed = 0;

    function start() {
      if (next >= addresses.length) return;

      const timer = setTimeout(start, 1500);

      tryImage(addresses[next++]).then(resolve, () => {
        clearTimeout(timer);
        failed += 1;
        if (failed === addresses.length) reject();
        else start();
      });
    }

    start();
  });
}

function loadPhoto(reciter) {
  if (!photoRequests.has(reciter.id)) {
    const [source, height, x, y] = [PHOTOS[reciter.id]].flat();

    photoRequests.set(reciter.id, tryImage(photoFile(reciter))
      .then(image => ({ image }))
      .catch(() => source
        ? fastestImage(photoAddresses(source)).then(image => ({ image, height, x, y }))
        : null)
      .catch(() => null));
  }

  return photoRequests.get(reciter.id);
}

/* Оригинал грузится, только когда портрет подходит к экрану. */

const photoObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        photoObserver.unobserve(entry.target);
        showOriginalPhoto(entry.target);
      });
    }, { rootMargin: "300px" })
  : null;

async function showOriginalPhoto(node) {
  const id = node.dataset.photo;
  const photo = await loadPhoto(BY_ID.get(id));

  /* Пока фото грузилось, плеер мог переключиться на другого чтеца. */
  if (!photo || node.dataset.photo !== id) return;

  const image = photo.image.cloneNode();

  /* Широкий кадр: увеличиваем и сдвигаем к лицу. */
  if (photo.height) {
    Object.assign(image.style, {
      height: `${photo.height}%`,
      width: "auto",
      left: `${photo.x}%`,
      top: `${photo.y}%`,
      transform: `translate(-${photo.x}%, -${photo.y}%)`
    });
  }

  node.classList.remove("no-photo", "blurry");
  node.replaceChildren(image);
}

function applyPhoto(node, reciter) {
  const hasSprite = reciter.photo !== null;

  node.dataset.photo = reciter.id;
  node.replaceChildren();
  node.classList.toggle("no-photo", !hasSprite);
  node.classList.toggle("blurry", hasSprite);
  node.dataset.letter = hasSprite ? "" : reciter.name.charAt(0);
  node.style.backgroundPosition = hasSprite
    ? `${(reciter.photo % 6) * 20}% ${Math.floor(reciter.photo / 6) * 20}%`
    : "";

  if (photoObserver) {
    photoObserver.unobserve(node);
    photoObserver.observe(node);
  } else {
    showOriginalPhoto(node);
  }
}

function portrait(reciter) {
  /* Имя всегда написано рядом, поэтому для чтения с экрана фото скрыто. */
  const node = h("span", { class: "portrait", "aria-hidden": "true" });
  applyPhoto(node, reciter);
  return node;
}

function flag(country) {
  const node = h("span", { class: "flag", "aria-hidden": "true" });

  const index = FLAG_INDEX[country];

  if (index === undefined) {
    node.classList.add(`flag-${country}`);
    return node;
  }

  node.style.backgroundPosition =
    `${(index % 5) * 25}% ${Math.floor(index / 5) * 50}%`;

  return node;
}

function description(reciter) {
  return reciter.surahs.length === 114
    ? tr("Полный Коран")
    : surahsCount(reciter.surahs.length);
}

/* =====================================================================
   3. ЗАПИСИ, ИЗБРАННОЕ, ВЫБОР ВЕРСИИ
   ===================================================================== */

const trackKey = track => `${track.type}:${track.reciterId}:${track.id}`;

const audioTrack = (reciter, surahId) => ({
  type: "audio",
  reciterId: reciter.id,
  id: surahId
});

function validTrack(track) {
  if (!track || typeof track !== "object") return false;

  const reciter = BY_ID.get(String(track.reciterId));

  /* Старые видео из избранного больше не поддерживаются и отсеиваются. */
  return Boolean(reciter) &&
    track.type === "audio" &&
    reciter.surahs.includes(Number(track.id));
}

const titleFor = track => SURAHS[track.id - 1].name;

/* ---------- Версии записи одного чтеца ---------- */

const EDITIONS_KEY = "noor-editions-v1";
const savedEditions = readStorage(EDITIONS_KEY);
const editionChoice = savedEditions && typeof savedEditions === "object"
  ? savedEditions
  : {};

function editionIndex(reciter) {
  const index = editionChoice[reciter.id];
  return reciter.editions[index] ? Number(index) : 0;
}

const editionOf = reciter => reciter.editions[editionIndex(reciter)];

function trackUrl(track) {
  const reciter = BY_ID.get(track.reciterId);
  return `${editionOf(reciter).server}${String(track.id).padStart(3, "0")}.mp3`;
}

/* ---------- Избранное ---------- */

const FAVORITES_KEY = "noor-simple-favorites-v1";

function loadFavorites() {
  let saved = readStorage(FAVORITES_KEY);

  /* Избранное из прошлых версий сайта. Старые ключи не удаляются. */
  if (!Array.isArray(saved)) saved = readStorage("noor-three-files-favorites");

  if (!Array.isArray(saved)) {
    const previous = readStorage("noor-favorites-v2", []);

    saved = Array.isArray(previous)
      ? previous.filter(Boolean).map(item => ({
          type: item.type,
          reciterId: String(item.rid),
          id: Number(item.sid)
        }))
      : [];
  }

  const unique = new Map();

  saved.filter(validTrack).forEach(item => {
    const track = {
      type: item.type,
      reciterId: String(item.reciterId),
      id: Number(item.id)
    };

    unique.set(trackKey(track), track);
  });

  return [...unique.values()];
}

let favorites = loadFavorites();

const isFavorite = track =>
  favorites.some(item => trackKey(item) === trackKey(track));

function setFavorites(next) {
  favorites = next;
  saveStorage(FAVORITES_KEY, favorites);
  syncHearts();

  if (route.name === "favorites") renderFavorites();
}

function toggleFavorite(track) {
  if (!isFavorite(track)) {
    setFavorites([...favorites, { ...track }]);
    return;
  }

  const before = favorites;

  setFavorites(favorites.filter(item => trackKey(item) !== trackKey(track)));
  notify("Удалено из избранного.", "Вернуть", () => setFavorites(before));
}

function updateHeart(node, active) {
  if (!node.firstChild) node.append(icon("heart"));

  const label = active ? "Удалить из избранного" : "Добавить в избранное";

  node.setAttribute("aria-pressed", String(active));
  node.setAttribute("aria-label", tr(label));
  node.title = tr(label);
}

function heartButton(track) {
  const node = h("button", {
    class: "icon-button heart",
    "data-favorite": trackKey(track),
    onclick: () => toggleFavorite(track)
  });

  updateHeart(node, isFavorite(track));
  return node;
}

function syncHearts() {
  const keys = new Set(favorites.map(trackKey));

  document.querySelectorAll("[data-favorite]").forEach(node => {
    updateHeart(node, keys.has(node.dataset.favorite));
  });

  document.querySelectorAll("[data-dua]").forEach(node => {
    updateHeart(node, duaFavorites.includes(node.dataset.dua));
  });

  $("favoritesCount").textContent = favorites.length + duaFavorites.length;

  if (currentTrack) {
    updateHeart($("playerFavorite"), keys.has(trackKey(currentTrack)));
  }
}

/* =====================================================================
   4. СТРАНИЦЫ
   Адрес после # хранит страницу: работают «Назад», обновление и ссылки.
   ===================================================================== */

let route = { name: "home", id: null };

const scrollPositions = new Map();
let currentHash = "";
let goingBack = false;

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

function parseRoute() {
  const [name = "", id = "", ayah = ""] = location.hash
    .replace(/^#\/?/, "")
    .split("/")
    .map(part => {
      try { return decodeURIComponent(part); } catch { return ""; }
    });

  if (["surahs", "favorites", "duas", "books"].includes(name)) return { name };
  if (name === "reciter" && BY_ID.has(id)) return { name, id };

  if (name === "book" && bookById(id)) {
    const chapters = bookById(id).chapters?.length || 0;
    return { name, id, ayah: Number(ayah) >= 1 && Number(ayah) <= chapters ? Number(ayah) : 0 };
  }
  if (name === "surah" && SURAHS[Number(id) - 1]) {
    return { name, id: Number(id), ayah: Number(ayah) || 0 };
  }

  return { name: "home" };
}

function openPage(jump = true) {
  route = parseRoute();
  if (!jump && route.name === "surah") route.ayah = 0;

  currentHash = location.hash;

  $("hero").hidden = route.name !== "home";
  content.className = "container";

  const section = {
    reciter: "home",
    surah: "surahs",
    book: "books"
  }[route.name] || route.name;

  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === section) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  ({
    home: renderHome,
    surahs: renderSurahs,
    surah: renderSurah,
    reciter: renderReciter,
    favorites: renderFavorites,
    duas: renderDuas,
    books: renderBooks,
    book: renderBook
  })[route.name]();

  const pageTitle = {
    surahs: tr("Коран"),
    favorites: tr("Избранное"),
    duas: tr("Дуа"),
    books: tr("Книги"),
    book: bookById(route.id)?.title[0],
    reciter: BY_ID.get(route.id)?.name,
    surah: tf("Сура: {0}", SURAHS[route.id - 1]?.name)
  }[route.name];

  document.title = pageTitle
    ? `${pageTitle} | NOOR`
    : tr("NOOR: читать и слушать Коран");

  window.scrollTo(0, goingBack ? scrollPositions.get(currentHash) || 0 : 0);
  goingBack = false;
}

/* «Назад» возвращает на то же место списка, обычный переход открывает верх. */

window.addEventListener("popstate", () => { goingBack = !linkClicked; });

let linkClicked = false;

document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;

  scrollPositions.set(currentHash, window.scrollY);

  if (link.getAttribute("href") === (location.hash || "#/")) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  linkClicked = true;
  setTimeout(() => { linkClicked = false; }, 0);
});

window.addEventListener("scroll", () => {
  if (location.hash === currentHash) {
    scrollPositions.set(currentHash, window.scrollY);
  }
}, { passive: true });

window.addEventListener("hashchange", () => {
  openPage();
  content.focus({ preventScroll: true });
});

function searchField(placeholder, label, oninput) {
  const input = h("input", {
    type: "search",
    placeholder,
    "aria-label": label,
    autocomplete: "off",
    oninput
  });

  return [h("div", { class: "search" }, icon("search"), input), input];
}

function select(label, options, onchange) {
  return h(
    "select",
    { class: "field", "aria-label": label, onchange },
    options.map(([text, value]) => new Option(tr(text), value))
  );
}

function shareButton(title) {
  return h("button", {
    class: "secondary",
    async onclick() {
      const url = location.href;

      if (navigator.share) {
        try {
          await navigator.share({ title, url });
          return;
        } catch (error) {
          if (error.name === "AbortError") return;
        }
      }

      try {
        await navigator.clipboard.writeText(url);
        notify("Ссылка скопирована.");
      } catch {
        notify("Браузер не дал скопировать. Возьми ссылку из адресной строки.");
      }
    }
  }, icon("share"), "Поделиться");
}

/* ---------- Главная: чтецы ---------- */

const homeFilter = { country: "all", fullOnly: false };

function renderHome() {
  renderContinue();

  const count = h("span", { class: "result-count", role: "status" });
  const results = h("div");

  const country = select(
    "Страна",
    [["Все страны", "all"], ...Object.entries(COUNTRIES).map(([code, name]) => [name, code])],
    event => { homeFilter.country = event.target.value; update(); }
  );

  const fullOnly = h("input", {
    type: "checkbox",
    onchange: event => { homeFilter.fullOnly = event.target.checked; update(); }
  });

  country.value = homeFilter.country;
  fullOnly.checked = homeFilter.fullOnly;

  content.replaceChildren(
    h("div", { class: "toolbar" },
      country,
      h("label", { class: "checkbox-label" }, fullOnly, "Только полный Коран"),
      count
    ),
    results
  );

  function update() {
    const query = $("searchInput").value;

    const found = RECITERS.filter(reciter =>
      (homeFilter.country === "all" || reciter.country === homeFilter.country) &&
      (!homeFilter.fullOnly || reciter.surahs.length === 114) &&
      reciter.names.some(name => matches(name, query))
    );

    const surahs = query.trim()
      ? SURAHS.filter(surah => surahMatches(surah, query))
      : [];

    results.replaceChildren();
    count.textContent = recitersCount(found.length);

    if (surahs.length) {
      results.append(
        h("h2", { class: "sub-title" }, "Суры"),
        h("div", { class: "surah-grid" }, surahs.map(surahRow))
      );
    }

    if (!found.length && !surahs.length) {
      results.append(h("p", { class: "empty-state" },
        "Ничего не найдено. Проверь написание или сбрось фильтры."));
    }

    Object.entries(COUNTRIES).forEach(([code, name]) => {
      const group = found.filter(reciter => reciter.country === code);
      if (!group.length) return;

      results.append(
        h("section", { class: "country" },
          h("div", { class: "country-heading" },
            flag(code),
            h("h2", {}, name),
            h("p", {}, recitersCount(group.length))
          ),
          h("div", { class: "reciters" }, group.map(reciter =>
            h("a", {
              class: "reciter",
              href: `#/reciter/${reciter.id}`,
              "data-reciter": reciter.id
            },
              portrait(reciter),
              h("h3", {}, reciter.name),
              h("p", {}, description(reciter))
            )
          ))
        )
      );
    });

    syncPlaying();
  }

  homeUpdate = update;
  update();
}

let homeUpdate = () => {};

function renderContinue() {
  const slot = $("continueSlot");
  const last = readStorage(LAST_KEY);

  slot.replaceChildren();

  if (currentTrack || !last || !validTrack(last.track)) return;

  const reciter = BY_ID.get(last.track.reciterId);
  const time = Number(last.time) || 0;

  slot.append(
    h("button", {
      class: "continue",
      onclick: () => playTrack(last.track, [], time)
    },
      portrait(reciter),
      h("span", { class: "continue-text" },
        h("strong", {}, tf("Продолжить: {0}", titleFor(last.track))),
        h("span", {}, tf("{0}, с {1}", reciter.name, formatTime(time)))
      ),
      icon("play")
    )
  );
}

/* ---------- Список сур ---------- */

function surahDetails(surah) {
  return [surah.meaning, ayahsCount(surah.ayahs)].filter(Boolean).join(", ");
}

function surahRow(surah) {
  return h("a", { class: "surah", href: `#/surah/${surah.id}` },
    h("span", { class: "badge-star" }, String(surah.id)),
    h("span", { class: "names" },
      h("strong", {}, surah.name),
      h("small", {}, surahDetails(surah))
    ),
    h("span", { class: "arabic-name", lang: "ar", dir: "rtl" }, surah.arabic)
  );
}

function juzRange(index) {
  const [start, ayah] = JUZ_STARTS[index];
  const next = JUZ_STARTS[index + 1];

  return {
    start,
    ayah,
    end: next ? next[0] - (next[1] === 1 ? 1 : 0) : 114
  };
}

function juzSelect(onchange) {
  return select(
    "Джуз",
    [["Все джузы", "all"], ...JUZ_STARTS.map((_, i) => [tf("Джуз {0}", i + 1), String(i)])],
    onchange
  );
}

function inJuz(id, value) {
  if (value === "all") return true;
  const { start, end } = juzRange(Number(value));
  return id >= start && id <= end;
}

function renderSurahs() {
  const [field, input] = searchField(
    "Название, смысл или номер", "Найти суру", update);
  const juz = juzSelect(update);
  const place = select("Место ниспослания", [
    ["Все суры", "all"],
    ["Мекканские", "meccan"],
    ["Мединские", "medinan"]
  ], update);
  const list = h("div", { class: "surah-grid" });

  const read = readStorage(READ_KEY);
  const readSurah = SURAHS[Number(read?.surah) - 1];

  content.replaceChildren(
    h("h1", { class: "section-title" }, "Коран"),
    readSurah && h("a", {
      class: "continue reading",
      href: `#/surah/${readSurah.id}/${Number(read.ayah) || 1}`
    },
      icon("book"),
      h("strong", { class: "continue-text" },
        tf("Продолжить чтение: {0}, аят {1}", readSurah.name, Number(read.ayah) || 1)),
      icon("right")
    ) || "",
    h("div", { class: "toolbar" }, field, place, juz),
    list
  );

  function update() {
    const found = SURAHS.filter(surah =>
      surahMatches(surah, input.value) &&
      inJuz(surah.id, juz.value) &&
      (place.value === "all" || surah.meccan === (place.value === "meccan"))
    );

    list.replaceChildren(...(found.length
      ? found.map(surahRow)
      : [h("p", { class: "empty-state" },
          "Такой суры нет. Попробуй номер от 1 до 114 или сбрось фильтры.")]));
  }

  update();
}

/* ---------- Страница суры: чтецы и текст ---------- */

const TEXT_KEY = "noor-text-v1";
const READ_KEY = "noor-read-v1";

const textSettings = {
  arabic: true, russian: true, latin: false, mushaf: false, cyrillic: false,
  scale: 1,
  ...readStorage(TEXT_KEY, {})
};

const uzText = text => textSettings.cyrillic ? text : uzLatin(text);

/* Берёт первый адрес, который ответил правильными данными. */

async function fetchFirst(addresses, read) {
  for (const address of addresses) {
    try {
      const response = await fetch(address);
      const result = response.ok && read(await response.json());
      if (result) return result;
    } catch { /* пробуем следующий адрес */ }
  }

  throw new Error("Не загрузилось: " + addresses[0]);
}

const textRequests = new Map();

async function loadText(id, code) {
  const verses = fetchFirst(
    TEXT_SOURCES.map(source => `${source}${code === "ru" ? "ru" : "en"}/${id}.json`),
    data => data.verses?.length && data.verses
  );

  if (code !== "uz") return verses;

  /* Узбекский перевод лежит отдельно от арабского текста. */
  const [list, uzbek] = await Promise.all([verses, fetchFirst(
    VERSE_SOURCES.map(source => `${source}${EDITION_OF_LANG.uz}/${id}.json`),
    data => data.chapter?.length && data.chapter
  )]);

  const byNumber = new Map(uzbek.map(verse => [verse.verse, verse.text]));
  return list.map(verse => ({ ...verse, translation: byNumber.get(verse.id) || "" }));
}

function requestText(id, code) {
  const key = `${code}:${id}`;

  if (!textRequests.has(key)) {
    const request = loadText(id, code);
    request.catch(() => textRequests.delete(key));
    textRequests.set(key, request);
  }

  return textRequests.get(key);
}

/*
  Источник записывает открытый танвин кодами старого шрифта.
  Меняем их на знаки Юникода, иначе вместо танвина видны чужие огласовки.
*/

function fixTanwin(text) {
  return text
    .replaceAll("\u0657", "\u08F0")
    .replaceAll("\u065E", "\u08F1")
    .replaceAll("\u0656", "\u08F2");
}

function defaultReciter(surahId) {
  const lastId = currentTrack?.reciterId || readStorage(LAST_KEY)?.track?.reciterId;
  const last = BY_ID.get(String(lastId));

  return last?.surahs.includes(surahId) ? last : BY_ID.get("123");
}

function renderSurah() {
  const surah = SURAHS[route.id - 1];
  const voices = RECITERS.filter(reciter => reciter.surahs.includes(surah.id));
  const voice = defaultReciter(surah.id);
  const text = h("div", {});

  const meta = [
    tf("Сура {0}", surah.id),
    surah.meaning && (lang === "ru" ? `«${surah.meaning}»` : surah.meaning),
    ayahsCount(surah.ayahs),
    tr(surah.meccan ? "мекканская" : "мединская")
  ].filter(Boolean).join(", ");

  const previous = SURAHS[surah.id - 2];
  const next = SURAHS[surah.id];

  content.replaceChildren(
    h("a", { class: "back-link", href: "#/surahs" }, icon("left"), "Все суры"),

    h("div", { class: "detail surah-head" },
      h("div", {},
        h("h1", {}, surah.name),
        h("p", { class: "detail-meta" }, meta),
        h("div", { class: "actions" },
          h("button", {
            class: "primary",
            onclick: () => playTrack(audioTrack(voice, surah.id))
          }, icon("play"), tf("Слушать: {0}", voice.name)),
          shareButton(tf("Сура: {0}", surah.name))
        )
      ),
      h("div", { class: "arabic-title", lang: "ar", dir: "rtl" }, surah.arabic)
    ),

    h("details", { class: "voices" },
      h("summary", {}, icon("right"),
        tf("Другие чтецы этой суры: {0}", voices.length - 1)),
      h("div", { class: "track-list" },
        voices.filter(reciter => reciter !== voice)
          .map(reciter => trackRow(audioTrack(reciter, surah.id), [], "reciter")))
    ),

    text,

    h("nav", { class: "pager", "aria-label": "Соседние суры" },
      previous && h("a", { class: "secondary", href: `#/surah/${previous.id}` },
        icon("left"), previous.name),
      next && h("a", { class: "secondary", href: `#/surah/${next.id}` },
        next.name, icon("right"))
    )
  );

  syncPlaying();
  renderText(surah, text);
}

/* Запоминает аят, который сейчас в верхней части экрана. */

const readObserver = new IntersectionObserver(entries => {
  const entry = entries.find(item => item.isIntersecting);
  if (!entry || route.name !== "surah") return;

  saveStorage(READ_KEY, {
    surah: route.id,
    ayah: Number(entry.target.dataset.ayah)
  }, true);
}, { rootMargin: "-25% 0px -65% 0px" });

async function renderText(surah, box, jump = route.ayah) {
  const verses = h("div", {});
  const code = textLang;

  function applySettings() {
    ["arabic", "russian", "latin"].forEach(name => {
      verses.classList.toggle(`hide-${name}`, !textSettings[name]);
    });

    verses.style.setProperty("--text-scale", textSettings.scale);
    saveStorage(TEXT_KEY, textSettings, true);
  }

  function toggle(name, label, redraw = false) {
    const input = h("input", {
      type: "checkbox",
      onchange() {
        textSettings[name] = input.checked;
        applySettings();
        if (redraw) renderText(surah, box, 0);
      }
    });

    input.checked = textSettings[name];
    return h("label", { class: "checkbox-label" }, input, label);
  }

  function resize(step) {
    const next = Math.round((textSettings.scale + step) * 10) / 10;
    textSettings.scale = Math.min(1.8, Math.max(0.8, next));
    applySettings();
  }

  box.replaceChildren(
    h("div", { class: "text-tools" },
      h("h2", { class: "sub-title" }, "Текст суры"),
      toggle("mushaf", "Сплошной текст", true),
      !textSettings.mushaf && [
        toggle("arabic", "Арабский"),
        toggle("russian", "Перевод"),
        toggle("latin", "Транскрипция"),
        code === "uz" && toggle("cyrillic", "Кириллица", true),
        languageSelect(() => renderText(surah, box, 0))
      ],
      h("div", { class: "size-buttons" },
        h("button", { "aria-label": "Уменьшить текст", onclick: () => resize(-0.1) }, "A"),
        h("button", { "aria-label": "Увеличить текст", onclick: () => resize(0.1) }, "A")
      )
    ),
    verses
  );

  applySettings();
  verses.append(h("p", { class: "empty-state" }, "Загружаю текст…"));

  try {
    const list = await requestText(surah.id, code);
    if (!verses.isConnected) return;

    const basmala = surah.id !== 1 && surah.id !== 9 &&
      h("p", { class: "bismillah", lang: "ar", dir: "rtl" }, BISMILLAH);

    const body = textSettings.mushaf
      ? [h("p", { class: "mushaf", lang: "ar", dir: "rtl" }, list.map(verse =>
          h("span", { "data-ayah": String(verse.id) },
            `${fixTanwin(verse.text)} \u06DD${arabicNumber(verse.id)} `)))]
      : list.map(verse => h("div", { class: "ayah", "data-ayah": String(verse.id) },
          h("span", { class: "badge-star" }, String(verse.id)),
          h("p", { class: "ayah-arabic", lang: "ar", dir: "rtl" }, fixTanwin(verse.text)),
          h("p", { class: "ayah-latin" }, verse.transliteration),
          h("p", { class: "ayah-russian", lang: code },
            code === "uz" ? uzText(verse.translation) : verse.translation)
        ));

    verses.replaceChildren(
      ...[basmala].filter(Boolean),
      ...body,
      h("p", { class: "note" },
        "Текст дан в чтении Хафс. У чтецов в передаче Варш, Калун, Шуба и ад-Дури слова и нумерация аятов местами отличаются.")
    );

    readObserver.disconnect();

    const target = jump > 1 && verses.querySelector(`[data-ayah="${jump}"]`);

    if (target) {
      /* Второй раз: после прокрутки браузер уточняет высоту соседних аятов. */
      target.scrollIntoView();
      requestAnimationFrame(() => target.scrollIntoView());
    }

    setTimeout(() => {
      verses.querySelectorAll("[data-ayah]").forEach(node => readObserver.observe(node));
    }, 300);
  } catch {
    if (!verses.isConnected) return;

    verses.replaceChildren(h("p", { class: "empty-state" },
      "Текст не загрузился. Проверь интернет. ",
      h("button", {
        class: "secondary",
        onclick: () => renderText(surah, box, jump)
      }, "Загрузить ещё раз")
    ));
  }
}

const arabicNumber = number =>
  String(number).replace(/\d/g, digit => "٠١٢٣٤٥٦٧٨٩"[digit]);

/* ---------- Страница чтеца ---------- */

function renderReciter() {
  const reciter = BY_ID.get(route.id);
  const meta = h("div", { class: "detail-meta" },
    flag(reciter.country),
    h("span", {}, `${tr(COUNTRIES[reciter.country])}. ${description(reciter)}`)
  );

  if (reciter.editions.length > 1) {
    const editions = select(
      "Версия записи",
      reciter.editions.map((edition, i) => [edition.title, String(i)]),
      event => changeEdition(reciter, Number(event.target.value))
    );

    editions.value = String(editionIndex(reciter));
    meta.append(editions);
  } else {
    meta.append(h("span", {}, tf("Передача: {0}", tr(reciter.editions[0].title))));
  }

  content.replaceChildren(
    h("a", { class: "back-link", href: "#/" }, icon("left"), "Все чтецы"),
    h("div", { class: "detail" },
      portrait(reciter),
      h("div", {},
        h("h1", {}, reciter.name),
        meta,
        h("div", { class: "actions" },
          h("button", {
            class: "primary",
            onclick: () => playTrack(audioTrack(reciter, reciter.surahs[0]))
          }, icon("play"), "Слушать с начала"),
          shareButton(reciter.name)
        )
      )
    )
  );

  renderReciterSurahs(reciter);
}

function changeEdition(reciter, index) {
  editionChoice[reciter.id] = index;
  saveStorage(EDITIONS_KEY, editionChoice);

  if (currentTrack?.reciterId === reciter.id) {
    playTrack(currentTrack, queue);
  }

  notify(tf("Выбрана запись: {0}.", tr(reciter.editions[index].title)));
}

function renderReciterSurahs(reciter) {
  const [field, input] = searchField(
    "Название, смысл или номер суры", "Найти суру", update);
  const juz = juzSelect(update);
  const note = h("p", { class: "note", role: "status" });
  const list = h("div", { class: "track-list" });

  content.append(h("div", { class: "toolbar" }, field, juz), note, list);

  function update() {
    const found = reciter.surahs.filter(id =>
      inJuz(id, juz.value) && surahMatches(SURAHS[id - 1], input.value));

    note.hidden = juz.value === "all";

    if (!note.hidden) {
      const { start, ayah } = juzRange(Number(juz.value));

      note.textContent = tf(
        "Джуз {0} начинается с суры {1}, аят {2}. Суры звучат целиком, без обрезки по границам джуза.",
        Number(juz.value) + 1, SURAHS[start - 1].name, ayah
      );
    }

    const tracks = found.map(id => audioTrack(reciter, id));

    list.replaceChildren(...(tracks.length
      ? tracks.map(track => trackRow(track, tracks))
      : [h("p", { class: "empty-state" }, "У этого чтеца нет подходящих записей.")]));

    syncPlaying();
  }

  update();
}

/* ---------- Строка записи ---------- */

/* mode: "surah" (страница чтеца), "reciter" (страница суры), "both" (избранное) */

function trackRow(track, tracks = [], mode = "surah") {
  const reciter = BY_ID.get(track.reciterId);
  const surah = SURAHS[track.id - 1];

  const title = mode === "reciter" ? reciter.name : titleFor(track);

  const details =
    mode === "both" ? reciter.name :
    mode === "reciter" ? COUNTRIES[reciter.country] :
    surahDetails(surah);

  const inside = [
    mode === "reciter"
      ? portrait(reciter)
      : h("span", { class: "badge-star" },
          h("span", {}, String(track.id)), icon("play")),
    h("span", { class: "names" },
      h("strong", {}, title),
      h("small", {}, details)
    ),
    mode !== "reciter" &&
      h("span", { class: "arabic-name", lang: "ar", dir: "rtl" }, surah.arabic),
    mode === "reciter" && icon("play")
  ];

  const main = h("button", {
    class: "track-main",
    onclick() {
      if (currentTrack && trackKey(currentTrack) === trackKey(track)) {
        togglePlay();
      } else {
        playTrack(track, tracks);
      }
    }
  }, inside);

  return h("div", { class: "track", "data-track": trackKey(track) },
    main,
    mode !== "reciter" && h("a", {
      class: "icon-button",
      href: `#/surah/${track.id}`,
      title: "Читать текст",
      "aria-label": tf("Читать текст суры: {0}", surah.name)
    }, icon("book")),
    heartButton(track)
  );
}

/* ---------- Избранное ---------- */

function renderFavorites() {
  const duas = DUAS.filter(dua => duaFavorites.includes(dua.id));

  duaObserver.disconnect();

  content.replaceChildren(
    h("h1", { class: "section-title" }, "Избранное"),
    !favorites.length && !duas.length
      ? h("p", { class: "empty-state" },
          "Здесь появятся суры и дуа, которые ты отметишь сердечком. ",
          h("a", { href: "#/" }, "Выбрать чтеца"))
      : "",
    favorites.length > 1
      ? h("div", { class: "toolbar" },
          h("button", {
            class: "primary",
            onclick: () => playTrack(favorites[0], favorites)
          }, icon("play"), "Слушать всё подряд"))
      : "",
    h("div", { class: "track-list" },
      favorites.map(track => trackRow(track, favorites, "both"))),
    duas.length
      ? h("section", { class: "duas favorite-duas" },
          h("h2", { class: "sub-title" }, "Дуа"),
          duas.map(duaCard))
      : ""
  );

  syncPlaying();
}

/* =====================================================================
   5. ДУА И КНИГИ
   ===================================================================== */

const DUA_SECTIONS = {
  all: "Все дуа",
  quran: "Из Корана",
  day: "Утро и вечер",
  sleep: "Сон",
  home: "Дом и быт",
  prayer: "Намаз",
  forgive: "Прощение",
  hard: "Трудности",
  food: "Еда и пост",
  travel: "Путь",
  people: "Люди",
  nature: "Природа"
};

const duaFilter = { section: "all", query: "" };

/* ---------- Избранные дуа ---------- */

const DUA_FAVORITES_KEY = "noor-dua-favorites-v1";
const DUA_IDS = new Set(DUAS.map(dua => dua.id));
const savedDuas = readStorage(DUA_FAVORITES_KEY);

let duaFavorites = Array.isArray(savedDuas)
  ? savedDuas.filter(id => DUA_IDS.has(id))
  : [];

function setDuaFavorites(next) {
  duaFavorites = next;
  saveStorage(DUA_FAVORITES_KEY, next);
  syncHearts();

  if (route.name === "favorites") renderFavorites();
}

function toggleDua(id) {
  const before = duaFavorites;

  if (!before.includes(id)) {
    setDuaFavorites([...before, id]);
    return;
  }

  setDuaFavorites(before.filter(item => item !== id));
  notify("Удалено из избранного.", "Вернуть", () => setDuaFavorites(before));
}

/* ---------- Перевод дуа из Корана ---------- */

const EDITION_OF_LANG = {
  uz: "uzb-muhammadsodikmu",
  ru: "rus-elmirkuliev",
  en: "eng-ummmuhammad"
};

const VERSE_SOURCES = [
  "https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/",
  "https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/"
];

const verseRequests = new Map();

function requestVerse([surah, ayah], code) {
  const path = `${EDITION_OF_LANG[code]}/${surah}/${ayah}.json`;

  if (!verseRequests.has(path)) {
    const request = fetchFirst(VERSE_SOURCES.map(source => source + path),
      data => typeof data.text === "string" && data.text);

    request.catch(() => verseRequests.delete(path));
    verseRequests.set(path, request);
  }

  return verseRequests.get(path);
}

/* Перевод запрашивается, когда карточка подходит к экрану. */

const duaObserver = new IntersectionObserver(entries => {
  entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
    duaObserver.unobserve(target);
    fillVerse(target);
  });
}, { rootMargin: "400px" });

async function fillVerse(node) {
  const ref = node.dataset.verse.split(":");
  const code = textLang;

  try {
    const text = await requestVerse(ref, code);
    if (code === textLang) node.textContent = code === "uz" ? uzText(text) : text;
  } catch {
    node.textContent = tr("Перевод не загрузился. Проверь интернет.");
  }
}

/* ---------- Карточка дуа ---------- */

function duaCard(dua) {
  const heart = h("button", {
    class: "icon-button heart",
    "data-dua": dua.id,
    onclick: () => toggleDua(dua.id)
  });

  const translation = h("p", { class: "dua-text", lang: textLang },
    dua.ref ? "Загружаю перевод…" : pick(dua.text, textLang));

  if (dua.ref) {
    translation.dataset.verse = dua.ref.join(":");
    duaObserver.observe(translation);
  }

  updateHeart(heart, duaFavorites.includes(dua.id));

  return h("article", { class: "dua" },
    h("div", { class: "dua-head" },
      h("h2", {}, pick(dua.title)),
      h("button", {
        class: "icon-button",
        "aria-label": "Скопировать",
        title: "Скопировать",
        async onclick() {
          try {
            await navigator.clipboard.writeText(`${dua.ar}\n\n${translation.textContent}`);
            notify("Скопировано.");
          } catch {
            notify("Браузер не дал скопировать.");
          }
        }
      }, icon("copy")),
      heart
    ),
    h("p", { class: "dua-arabic", lang: "ar", dir: "rtl" }, dua.ar),
    translation,
    dua.ref
      ? h("a", { class: "dua-source", href: `#/surah/${dua.ref.join("/")}` },
          tf("Коран, {0}", dua.ref.join(":")))
      : h("p", { class: "dua-source" }, "Хиснуль-муслим")
  );
}

function languageSelect(onchange) {
  const node = select("Язык перевода", [
    ["O‘zbekcha", "uz"], ["Русский", "ru"], ["English", "en"]
  ], () => { textLang = node.value; onchange(); });

  node.value = textLang;
  return node;
}

function renderDuas() {
  const [field, input] = searchField("Название или слова дуа", "Найти дуа", () => {
    duaFilter.query = input.value;
    update();
  });
  const sections = h("div", { class: "chips" });
  const list = h("div", { class: "duas" });

  input.value = duaFilter.query;

  content.replaceChildren(
    h("h1", { class: "section-title" }, "Дуа"),
    h("p", { class: "note" },
      "Дуа из Корана и сборника «Хиснуль-муслим» на арабском языке с переводом."),
    h("div", { class: "toolbar" }, field, languageSelect(update)),
    sections,
    list
  );

  function update() {
    const query = duaFilter.query;

    duaObserver.disconnect();

    const plain = normalize(query);
    const plainArabic = bareArabic(query);

    const found = DUAS.filter(dua => {
      if (plainArabic) return bareArabic(dua.ar).includes(plainArabic);
      if (!plain) return true;

      return dua.title.some(title => matches(title, query)) ||
        (dua.text || []).some(text => normalize(text).includes(plain));
    });

    sections.replaceChildren(...Object.entries(DUA_SECTIONS).map(([code, title]) => {
      const number = found.filter(dua => code === "all" || dua.cat === code).length;

      return h("button", {
        class: "filter-chip",
        "aria-pressed": String(duaFilter.section === code),
        onclick() { duaFilter.section = code; update(); }
      }, title, h("span", {}, String(number)));
    }));

    const shown = found.filter(dua =>
      duaFilter.section === "all" || dua.cat === duaFilter.section);

    list.replaceChildren(...(shown.length
      ? shown.map(duaCard)
      : [h("p", { class: "empty-state" },
          "Такого дуа нет. Измени запрос или выбери другой раздел.")]));
  }

  update();
}

/* ---------- Книги ---------- */

const SHAYKH = [
  "Shayx Muhammad Sodiq Muhammad Yusuf",
  "Шейх Мухаммад Содик Мухаммад Юсуф",
  "Shaykh Muhammad Sodiq Muhammad Yusuf"
];
const AVLONIY = ["Abdulla Avloniy", "Абдулла Авлони", "Abdulla Avloni"];
const LIBRARY = "https://qr.natlib.uz/file/read/";
const MUTOLAA = "https://mutolaa.com/uz/book/";

/*
  Где читается книга:
    hadith   сорок хадисов из файла books.js
    wiki     текст открывается на сайте, источник Викитека (общественное достояние)
    links    чтение на сайте библиотеки или издателя: [подпись, адрес]
*/

const BOOKS = [
  {
    id: "nawawi",
    group: "site",
    title: ["Qirq hadis", "Сорок хадисов", "Forty Hadith"],
    author: ["Imom Navaviy", "Имам ан-Навави", "Imam an-Nawawi"],
    about: [
      "Dinning asoslarini jamlagan 42 hadis: arabcha matn va tarjima.",
      "42 хадиса об основах религии: арабский текст и перевод.",
      "42 hadith on the foundations of the religion, in Arabic with translation."
    ],
    hadith: true
  },
  {
    id: "anbiyo",
    group: "site",
    title: [
      "Muxtasar tarixi anbiyo va tarixi Islom",
      "Краткая история пророков и ислама",
      "A Short History of the Prophets and Islam"
    ],
    author: AVLONIY,
    about: [
      "Payg‘ambarlar va Islom tarixi haqida, 1913-yil.",
      "О пророках и истории ислама, 1913 год.",
      "On the prophets and the history of Islam, 1913."
    ],
    wiki: "Muxtasar tarixi anbiyo va tarixi Islom",
    verses: true
  },
  {
    id: "guliston",
    group: "site",
    title: [
      "Turkiy guliston yoxud axloq",
      "Тюркский гулистан, или Нравственность",
      "The Turkic Gulistan, or Morality"
    ],
    author: AVLONIY,
    about: [
      "Tarbiya, yaxshi va yomon xulqlar haqida, 1917-yil nashri.",
      "О воспитании, хороших и дурных качествах, издание 1917 года.",
      "On upbringing and good and bad character, 1917 edition."
    ],
    wiki: "Turkiy Guliston yoxud axloq",
    verses: true
  },
  {
    id: "otkan-kunlar",
    group: "site",
    title: ["O‘tkan kunlar", "Минувшие дни", "Bygone Days"],
    author: ["Abdulla Qodiriy", "Абдулла Кадыри", "Abdulla Qodiriy"],
    about: [
      "Birinchi o‘zbek romani, 57 bob, 1926-yil.",
      "Первый узбекский роман, 57 глав, 1926 год.",
      "The first Uzbek novel, 57 chapters, 1926."
    ],
    wiki: "O'tkan kunlar",
    chapters: OTKAN_KUNLAR
  },

  {
    id: "saodat",
    group: "library",
    title: ["Saodat asri qissalari", "Рассказы эпохи счастья", "Stories from the Age of Bliss"],
    author: ["Ahmad Lutfiy Qozonchi", "Ахмад Лутфи Казанчи", "Ahmed Lütfi Kazancı"],
    about: [
      "Payg‘ambarimiz sollallohu alayhi vasallam hayotlari haqidagi qissalar, to‘rt kitob.",
      "Повествование о жизни Пророка, да благословит его Аллах и приветствует, четыре книги.",
      "Stories from the life of the Prophet, peace be upon him, in four books."
    ],
    links: [
      ["{0}-kitob", LIBRARY + "19ded2a9-386b-415a-86c0-28ea5764ac8f.pdf"],
      ["{0}-kitob", LIBRARY + "9fcf5823-9663-4c1b-9b22-6e2667c96869.pdf"],
      ["{0}-kitob", LIBRARY + "1557e1f1-ee72-475f-90d4-13cb68189f25.pdf"],
      ["{0}-kitob", LIBRARY + "e9615e6b-1384-44c0-828e-b67dcf3201c2.pdf"]
    ]
  },
  {
    id: "silayi-rahm",
    group: "library",
    title: ["Yaxshilik va silayi rahm", "Благочестие и родственные связи", "Kindness and Family Ties"],
    author: SHAYKH,
    about: [
      "Ota-ona va qarindoshlarga yaxshilik qilish haqida.",
      "О доброте к родителям и родственникам.",
      "On kindness to parents and relatives."
    ],
    links: [["Читать", MUTOLAA + "yaxshilik-va-silayi-rahm"]]
  },

  {
    id: "tafsir",
    group: "paid",
    title: ["Tafsiri Hilol", "Тафсир Хилол", "Tafsir Hilal"],
    author: SHAYKH,
    about: [
      "Qur’oni Karim tafsiri. Shu muallifning ma’nolar tarjimasi saytning «Qur’on» bo‘limida to‘liq va bepul ochiq.",
      "Толкование Корана. Перевод смыслов этого же автора целиком и бесплатно открыт на сайте в разделе «Коран».",
      "A commentary on the Quran. The same author’s translation of the meanings is open in full and free in the Quran section."
    ],
    links: [["Открыть приложение", "https://apps.apple.com/app/id1130844977"]]
  },
  {
    id: "oila",
    group: "paid",
    title: ["Baxtiyor oila", "Счастливая семья", "A Happy Family"],
    author: SHAYKH,
    about: [
      "Oila qurish, er-xotin haqlari va farzand tarbiyasi haqida.",
      "О создании семьи, правах супругов и воспитании детей.",
      "On building a family, the rights of spouses and raising children."
    ],
    links: [["Читать", MUTOLAA + "baxtiyor-oila"]]
  },
  {
    id: "ruhiy",
    group: "paid",
    title: ["Ruhiy tarbiya", "Духовное воспитание", "Spiritual Education"],
    author: SHAYKH,
    about: [
      "Nafs tarbiyasi va ruhiy kamolot haqida.",
      "О воспитании души и духовном совершенстве.",
      "On training the soul and spiritual growth."
    ],
    links: [
      ["{0}-kitob", MUTOLAA + "ruhiy-tarbiya-1-juz"],
      ["{0}-kitob", MUTOLAA + "ruhiy-tarbiya-2-juz"]
    ]
  },
  {
    id: "iymon",
    group: "paid",
    title: ["Iymon", "Вера", "Faith"],
    author: SHAYKH,
    about: ["Iymon asoslari haqida.", "Об основах веры.", "On the foundations of faith."],
    links: [["Читать", MUTOLAA + "iymon"]]
  }
];

const BOOK_GROUPS = {
  site: ["Читать на сайте", ""],
  library: [
    "Бесплатно в других библиотеках",
    "Книга откроется на сайте Национальной библиотеки Узбекистана или Mutolaa."
  ],
  paid: [
    "В приложениях издателя",
    "Эти книги защищены авторским правом. Полный текст открыт в приложениях с подпиской."
  ]
};

const bookById = id => BOOKS.find(book => book.id === id && !book.links);

/* ---------- Где остановился читатель: { книга: [глава, абзац] } ---------- */

const BOOK_KEY = "noor-books-v1";

const bookPlaces = () => {
  const saved = readStorage(BOOK_KEY);
  return saved && typeof saved === "object" ? saved : {};
};

const bookObserver = new IntersectionObserver(entries => {
  const entry = entries.find(item => item.isIntersecting);
  if (!entry || route.name !== "book") return;

  saveStorage(BOOK_KEY, {
    ...bookPlaces(),
    [route.id]: [route.ayah, Number(entry.target.dataset.line)]
  }, true);
}, { rootMargin: "-25% 0px -65% 0px" });

function watchLines(box) {
  bookObserver.disconnect();
  box.querySelectorAll("[data-line]").forEach(node => bookObserver.observe(node));
}

function goToLine(box, line) {
  const target = box.querySelector(`[data-line="${line}"]`);
  if (!target) return;

  target.scrollIntoView();
  requestAnimationFrame(() => target.scrollIntoView());
}

/* ---------- Список книг ---------- */

function bookCover(book) {
  return h("div", { class: "book-cover", "aria-hidden": "true" },
    h("span", {}, book.title[0]));
}

function bookCard(book) {
  const place = bookPlaces()[book.id];
  const outside = { target: "_blank", rel: "noopener noreferrer" };

  return h("article", { class: "book" },
    book.links ? bookCover(book) : h("a", { href: `#/book/${book.id}`, tabindex: "-1" }, bookCover(book)),
    h("div", {},
      h("h3", {}, book.title[0]),
      lang !== "uz" && h("p", { class: "book-translated" }, pick(book.title)),
      h("p", { class: "book-author" }, pick(book.author)),
      h("p", {}, pick(book.about)),
      h("div", { class: "actions" },
        book.links
          ? book.links.map(([label, url], index) =>
              h("a", { class: "secondary", href: url, ...outside },
                label.includes("{0}") ? tf("Книга {0}", index + 1) : label,
                icon("external")))
          : h("a", { class: "primary", href: `#/book/${book.id}` },
              icon("book"), place ? "Читать дальше" : "Читать")
      )
    )
  );
}

function renderBooks() {
  content.replaceChildren(
    h("h1", { class: "section-title" }, "Книги"),
    ...Object.entries(BOOK_GROUPS).map(([code, [title, note]]) =>
      h("section", { class: "book-group" },
        h("h2", { class: "sub-title" }, title),
        note && h("p", { class: "note" }, note),
        h("div", { class: "books" },
          BOOKS.filter(book => book.group === code).map(bookCard))
      ))
  );
}

/* ---------- Читалка ---------- */

function renderBook() {
  const book = bookById(route.id);
  const text = h("div", { class: "reader" });
  const number = route.ayah;
  const chapter = book.chapters && number ? book.chapters[number - 1] : "";

  text.style.setProperty("--text-scale", textSettings.scale);

  function resize(step) {
    const next = Math.round((textSettings.scale + step) * 10) / 10;

    textSettings.scale = Math.min(1.8, Math.max(0.8, next));
    text.style.setProperty("--text-scale", textSettings.scale);
    saveStorage(TEXT_KEY, textSettings, true);
  }

  content.replaceChildren(
    h("a", { class: "back-link", href: number ? `#/book/${book.id}` : "#/books" },
      icon("left"), number ? book.title[0] : "Все книги"),
    h("div", { class: "reader-head" },
      h("div", {},
        h("h1", {}, chapter || book.title[0]),
        h("p", { class: "detail-meta" }, chapter
          ? tf("Глава {0} из {1}", number, book.chapters.length)
          : pick(book.author))
      ),
      book.hadith && languageSelect(() => showHadiths(text)),
      h("div", { class: "size-buttons" },
        h("button", { "aria-label": "Уменьшить текст", onclick: () => resize(-0.1) }, "A"),
        h("button", { "aria-label": "Увеличить текст", onclick: () => resize(0.1) }, "A")
      )
    ),
    text
  );

  if (book.hadith) {
    showHadiths(text);
  } else if (book.chapters && !number) {
    showChapters(book, text);
  } else {
    showWiki(book, number, text);
  }
}

/* Кнопка возврата к месту, где читатель остановился в этой главе. */

function resumeButton(book, number, box) {
  const [chapter, line] = bookPlaces()[book.id] || [];
  if (chapter !== number || !(line > 3)) return null;

  return h("button", {
    class: "continue reading",
    onclick: () => goToLine(box, line)
  }, icon("book"), h("strong", { class: "continue-text" }, "Перейти к месту, где ты остановился"),
  icon("right"));
}

function showChapters(book, box) {
  const [saved] = bookPlaces()[book.id] || [];
  const title = book.chapters[saved - 1];

  box.replaceChildren(
    title
      ? h("a", { class: "continue reading", href: `#/book/${book.id}/${saved}` },
          icon("book"),
          h("strong", { class: "continue-text" }, tf("Продолжить: {0}", `${saved}. ${title}`)),
          icon("right"))
      : "",
    h("div", { class: "surah-grid" }, book.chapters.map((name, index) =>
      h("a", { class: "surah", href: `#/book/${book.id}/${index + 1}` },
        h("span", { class: "badge-star" }, String(index + 1)),
        h("span", { class: "names" }, h("strong", {}, name)))))
  );
}

/* ---------- Сорок хадисов ---------- */

const HADITH_ENGLISH = [
  "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-nawawi.json",
  "https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/editions/eng-nawawi.json"
];

let englishHadiths = null;

function showHadiths(box) {
  const book = bookById("nawawi");
  const code = textLang;

  box.replaceChildren(
    resumeButton(book, 0, box) || "",
    ...NAWAWI.map(hadith => h("article", { class: "dua", "data-line": String(hadith.id) },
      h("div", { class: "dua-head" },
        h("span", { class: "badge-star" }, String(hadith.id)),
        h("h2", {}, pick(hadith.title))),
      h("p", { class: "dua-arabic", lang: "ar", dir: "rtl" }, hadith.ar),
      h("p", { class: "dua-text", lang: code, "data-english": code === "en" && String(hadith.id) },
        code === "en" ? "Загружаю перевод…" : hadith.text[code === "uz" ? 0 : 1]),
      h("p", { class: "dua-source" }, hadith.source[lang === "ru" ? 1 : 0])
    ))
  );

  watchLines(box);
  if (code === "en") fillEnglishHadiths(box);
}

async function fillEnglishHadiths(box) {
  const nodes = box.querySelectorAll("[data-english]");

  try {
    englishHadiths ??= await fetchFirst(HADITH_ENGLISH,
      data => data.hadiths?.length && new Map(
        data.hadiths.map(item => [String(item.hadithnumber), item.text.replace(/<[^>]*>/g, " ")])));

    nodes.forEach(node => { node.textContent = englishHadiths.get(node.dataset.english) || ""; });
  } catch {
    nodes.forEach(node => {
      node.textContent = tr("Перевод не загрузился. Проверь интернет.");
    });
  }
}

/* ---------- Книги из Викитеки ---------- */

const wikiRequests = new Map();

function requestWiki(page) {
  if (!wikiRequests.has(page)) {
    const query = new URLSearchParams({
      action: "parse", page, prop: "text", format: "json", formatversion: "2", origin: "*"
    });
    const request = fetchFirst([`https://wikisource.org/w/api.php?${query}`],
      data => {
        const lines = wikiLines(data.parse?.text || "");
        return lines.length && lines;
      });

    request.catch(() => wikiRequests.delete(page));
    wikiRequests.set(page, request);
  }

  return wikiRequests.get(page);
}

/* Берём из страницы только строки текста, чужая разметка на сайт не попадает. */

function wikiLines(html) {
  const page = new DOMParser().parseFromString(html, "text/html");

  page.querySelectorAll(
    "style, script, table, sup, .ws-noexport, .noprint, [class*='license']"
  ).forEach(node => node.remove());

  page.querySelectorAll("br").forEach(node => node.replaceWith("\n"));
  page.querySelectorAll("p, div, li, h1, h2, h3, h4, dd").forEach(node => node.append("\n"));

  return page.body.textContent
    .split("\n")
    .map(line => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

const isHeading = line =>
  line.length < 70 && /\p{L}{3}/u.test(line) && line === line.toUpperCase();

async function showWiki(book, number, box) {
  const page = book.chapters
    ? `${book.wiki}/${String(number).padStart(2, "0")}`
    : book.wiki;

  box.replaceChildren(h("p", { class: "empty-state" }, "Загружаю текст…"));

  let lines;

  try {
    lines = await requestWiki(page);
  } catch {
    if (box.isConnected) {
      box.replaceChildren(h("p", { class: "empty-state" },
        "Текст не загрузился. Проверь интернет. ",
        h("button", {
          class: "secondary",
          onclick: () => showWiki(book, number, box)
        }, "Загрузить ещё раз")));
    }
    return;
  }

  if (!box.isConnected) return;

  const headings = [];

  const nodes = lines.map((line, index) => {
    const data = { "data-line": String(index), lang: "uz" };

    if (!book.chapters && isHeading(line)) {
      const node = h("h2", data, line.charAt(0) + line.slice(1).toLowerCase());
      headings.push(node);
      return node;
    }

    const verse = book.verses && line.length < 62 && !/^[—–-]/.test(line);
    return h("p", { ...data, class: verse ? "verse" : null }, line);
  });

  const previous = number > 1 && number - 1;
  const next = book.chapters && number < book.chapters.length && number + 1;

  box.replaceChildren(
    resumeButton(book, number, box) || "",
    headings.length > 2
      ? h("details", { class: "voices" },
          h("summary", {}, icon("right"), tf("Содержание: {0}", headings.length)),
          h("div", { class: "contents" }, headings.map(node =>
            h("button", { onclick: () => node.scrollIntoView() }, node.textContent))))
      : "",
    ...nodes,
    h("p", { class: "note" }, "Текст из Викитеки, общественное достояние."),
    h("nav", { class: "pager", "aria-label": "Соседние главы" },
      previous && h("a", { class: "secondary", href: `#/book/${book.id}/${previous}` },
        icon("left"), book.chapters[previous - 1]),
      next && h("a", { class: "secondary", href: `#/book/${book.id}/${next}` },
        book.chapters[next - 1], icon("right")))
  );

  watchLines(box);
}

/* =====================================================================
   6. ПЛЕЕР
   ===================================================================== */

const LAST_KEY = "noor-last-v1";
const PLAYER_KEY = "noor-player-v1";

const savedPlayer = readStorage(PLAYER_KEY) || {};

const settings = {
  repeat: ["off", "one", "all"].includes(savedPlayer.repeat) ? savedPlayer.repeat : "off",
  speed: [0.75, 1, 1.25, 1.5].includes(savedPlayer.speed) ? savedPlayer.speed : 1,
  volume: savedPlayer.volume >= 0 && savedPlayer.volume <= 1 ? savedPlayer.volume : 1
};

let currentTrack = null;
let queue = [];
let resumeAt = 0;
let seeking = false;
let lastSaved = 0;
let sleepTimer = null;
let stopAfterTrack = false;

const saveSettings = () => saveStorage(PLAYER_KEY, settings, true);

function playTrack(track, tracks = [], startAt = 0) {
  if (!validTrack(track)) return;

  const reciter = BY_ID.get(track.reciterId);

  savePosition();

  currentTrack = { ...track };
  queue = tracks.length
    ? [...tracks]
    : reciter.surahs.map(id => audioTrack(reciter, id));
  resumeAt = startAt;

  audio.src = trackUrl(track);
  audio.defaultPlaybackRate = audio.playbackRate = settings.speed;

  $("player").hidden = false;
  showPlayerTrack();

  document.body.classList.add("has-player");
  $("continueSlot").replaceChildren();

  showTime(startAt, 0);
  updateMediaSession(reciter);
  syncHearts();
  syncPlaying();
  startPlayback();
}

function showPlayerTrack() {
  const reciter = BY_ID.get(currentTrack.reciterId);

  $("playerTitle").textContent = `${currentTrack.id}. ${titleFor(currentTrack)}`;
  $("playerTitle").href = `#/surah/${currentTrack.id}`;
  $("playerReciter").textContent = reciter.name;
  $("playerPhoto").href = `#/reciter/${reciter.id}`;
  $("playerPhoto").setAttribute("aria-label", tf("Открыть чтеца: {0}", reciter.name));
  applyPhoto($("playerPhoto"), reciter);
}

function startPlayback() {
  audio.play()?.catch(error => {
    /* Сетевые ошибки показывает обработчик "error" ниже. */
    if (error.name === "NotAllowedError") {
      notify("Браузер ждёт нажатия. Нажми кнопку воспроизведения в плеере.");
    }
  });
}

function togglePlay() {
  if (!currentTrack) return;

  if (!audio.paused) {
    audio.pause();
  } else if (audio.error) {
    playTrack(currentTrack, queue, resumeAt || audio.currentTime);
  } else {
    startPlayback();
  }
}

function stepTrack(direction, automatic = false) {
  if (!currentTrack) return;

  const index = queue.findIndex(track => trackKey(track) === trackKey(currentTrack));
  let next = queue[index + direction];

  if (!next && settings.repeat === "all") {
    next = direction > 0 ? queue[0] : queue[queue.length - 1];
  }

  if (next) {
    playTrack(next, queue);
  } else if (!automatic) {
    notify(direction > 0 ? "Это последняя запись в списке." : "Это первая запись в списке.");
  }
}

function seekBy(seconds) {
  if (!currentTrack || !Number.isFinite(audio.duration)) return;
  audio.currentTime = Math.min(audio.duration, Math.max(0, audio.currentTime + seconds));
}

function savePosition() {
  /* До загрузки записи время равно 0: не затираем им сохранённое место. */
  if (!currentTrack || !audio.readyState || resumeAt) return;

  lastSaved = Date.now();
  saveStorage(LAST_KEY, {
    track: currentTrack,
    time: audio.ended ? 0 : Math.floor(audio.currentTime)
  }, true);
}

function closePlayer() {
  savePosition();
  audio.pause();
  audio.removeAttribute("src");
  audio.load();

  currentTrack = null;
  queue = [];
  resumeAt = 0;
  setSleep("0");

  $("player").hidden = true;
  $("player").classList.remove("expanded");
  $("moreButton").setAttribute("aria-expanded", "false");
  document.body.classList.remove("has-player", "is-playing", "is-loading");

  if ("mediaSession" in navigator) navigator.mediaSession.metadata = null;

  syncPlaying();
  if (route.name === "home") renderContinue();
}

/* ---------- Отображение ---------- */

function setFill(bar) {
  bar.style.setProperty("--fill", `${(bar.value / bar.max) * 100}%`);
}

function showTime(time, duration) {
  $("timeNow").textContent = formatTime(time);
  $("timeTotal").textContent = formatTime(duration);

  const bar = $("seekBar");

  if (!seeking) bar.value = duration ? (time / duration) * 1000 : 0;

  bar.disabled = !duration;
  bar.setAttribute("aria-valuetext", tf("{0} из {1}", formatTime(time), formatTime(duration)));
  setFill(bar);
}

function syncPlaying() {
  const playing = Boolean(currentTrack) && !audio.paused;
  const key = currentTrack ? trackKey(currentTrack) : "";

  document.body.classList.toggle("is-playing", playing);
  setIcon($("playButton"), playing ? "pause" : "play", playing ? "Пауза" : "Слушать");

  document.querySelectorAll("[data-track]").forEach(row => {
    const current = row.dataset.track === key;
    const star = row.querySelector(".badge-star .icon");

    row.classList.toggle("current", current);

    if (star) {
      star.replaceWith(icon(current && playing ? "pause" : "play"));
    }
  });

  document.querySelectorAll("[data-reciter]").forEach(card => {
    card.classList.toggle(
      "is-current-reciter",
      card.dataset.reciter === currentTrack?.reciterId
    );
  });
}

function showRepeat() {
  const labels = { off: "Без повтора", one: "Повтор суры", all: "Повтор списка" };
  const node = $("repeatButton");

  audio.loop = settings.repeat === "one";
  node.replaceChildren(icon("repeat"), tr(labels[settings.repeat]));
  node.setAttribute("aria-pressed", String(settings.repeat !== "off"));
}

function showVolume() {
  const silent = audio.muted || !audio.volume;

  $("volumeBar").value = silent ? 0 : Math.round(audio.volume * 100);
  setFill($("volumeBar"));
  setIcon($("muteButton"), silent ? "muted" : "volume",
    silent ? "Включить звук" : "Выключить звук");
}

/* ---------- Таймер сна ---------- */

function setSleep(value) {
  clearTimeout(sleepTimer);
  sleepTimer = null;
  stopAfterTrack = value === "end";

  $("sleepSelect").value = value;
  $("sleepSelect").parentElement.classList.toggle("is-on", value !== "0");

  /* При повторе одной суры событие "ended" не приходит. */
  audio.loop = settings.repeat === "one" && !stopAfterTrack;

  const minutes = Number(value);

  if (minutes > 0) {
    sleepTimer = setTimeout(() => {
      audio.pause();
      setSleep("0");
      notify("Таймер сна остановил чтение.");
    }, minutes * 60000);
  }
}

/* ---------- Управление с экрана блокировки и наушников ---------- */

function updateMediaSession(reciter) {
  if (!("mediaSession" in navigator) || !("MediaMetadata" in window)) return;

  navigator.mediaSession.metadata = new MediaMetadata({
    title: titleFor(currentTrack),
    artist: reciter.name,
    album: "NOOR"
  });
}

if ("mediaSession" in navigator) {
  Object.entries({
    play: startPlayback,
    pause: () => audio.pause(),
    previoustrack: () => stepTrack(-1),
    nexttrack: () => stepTrack(1),
    seekbackward: () => seekBy(-10),
    seekforward: () => seekBy(10),
    seekto: details => { audio.currentTime = details.seekTime; }
  }).forEach(([action, handler]) => {
    try {
      navigator.mediaSession.setActionHandler(action, handler);
    } catch { /* действие не поддерживается этим браузером */ }
  });
}

/* ---------- События аудио ---------- */

audio.addEventListener("loadedmetadata", () => {
  if (resumeAt && resumeAt < audio.duration - 3) audio.currentTime = resumeAt;
  resumeAt = 0;
  showTime(audio.currentTime, audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!currentTrack || !audio.readyState) return;
  if (!seeking) showTime(audio.currentTime, audio.duration || 0);
  if (Date.now() - lastSaved > 5000) savePosition();
});

audio.addEventListener("play", syncPlaying);

audio.addEventListener("pause", () => {
  savePosition();
  syncPlaying();
});

["loadstart", "waiting"].forEach(name => {
  audio.addEventListener(name, () => {
    document.body.classList.toggle("is-loading", Boolean(currentTrack));
  });
});

["playing", "canplay", "error", "pause"].forEach(name => {
  audio.addEventListener(name, () => {
    document.body.classList.remove("is-loading");
  });
});

audio.addEventListener("ended", () => {
  if (stopAfterTrack) {
    setSleep("0");
    notify("Сура закончилась, таймер сна остановил чтение.");
    return;
  }

  stepTrack(1, true);
});

audio.addEventListener("error", () => {
  if (!currentTrack || !audio.getAttribute("src")) return;

  audio.pause();
  syncPlaying();

  const track = currentTrack;

  notify(
    navigator.onLine === false
      ? "Нет интернета. Запись не загрузилась."
      : "Сервер не отдал эту запись.",
    "Попробовать ещё раз",
    () => playTrack(track, queue, resumeAt)
  );
});

window.addEventListener("pagehide", savePosition);

/* ---------- Кнопки плеера ---------- */

setIcon($("previousButton"), "previous", "Предыдущая запись");
setIcon($("nextButton"), "next", "Следующая запись");
setIcon($("backButton"), "back", "Назад на 10 секунд");
setIcon($("forwardButton"), "forward", "Вперёд на 10 секунд");
setIcon($("moreButton"), "more", "Настройки плеера");
setIcon($("closePlayer"), "close", "Закрыть плеер");

$("playButton").addEventListener("click", togglePlay);
$("previousButton").addEventListener("click", () => stepTrack(-1));
$("nextButton").addEventListener("click", () => stepTrack(1));
$("backButton").addEventListener("click", () => seekBy(-10));
$("forwardButton").addEventListener("click", () => seekBy(10));
$("closePlayer").addEventListener("click", closePlayer);

$("playerFavorite").addEventListener("click", () => {
  if (currentTrack) toggleFavorite(currentTrack);
});

$("moreButton").addEventListener("click", () => {
  const open = $("player").classList.toggle("expanded");
  $("moreButton").setAttribute("aria-expanded", String(open));
});

$("seekBar").addEventListener("input", event => {
  seeking = true;
  setFill(event.target);
  $("timeNow").textContent =
    formatTime((event.target.value / 1000) * (audio.duration || 0));
});

$("seekBar").addEventListener("change", event => {
  seeking = false;

  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (event.target.value / 1000) * audio.duration;
  }
});

$("repeatButton").addEventListener("click", () => {
  settings.repeat = { off: "one", one: "all", all: "off" }[settings.repeat];
  showRepeat();
  saveSettings();
});

$("speedSelect").addEventListener("change", event => {
  settings.speed = Number(event.target.value);
  audio.defaultPlaybackRate = audio.playbackRate = settings.speed;
  saveSettings();
});

$("sleepSelect").addEventListener("change", event => setSleep(event.target.value));

$("volumeBar").addEventListener("input", event => {
  settings.volume = event.target.value / 100;
  audio.muted = false;
  audio.volume = settings.volume;
  saveSettings();
});

$("muteButton").addEventListener("click", () => {
  if (!audio.volume) {
    audio.volume = settings.volume = 1;
    audio.muted = false;
    saveSettings();
  } else {
    audio.muted = !audio.muted;
  }
});

audio.addEventListener("volumechange", showVolume);

/* ---------- Клавиатура ---------- */

document.addEventListener("keydown", event => {
  if (!currentTrack || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.target.closest("input, select, textarea")) return;
  if (event.code === "Space" && event.target.closest("button, a, summary")) return;

  const action = {
    Space: togglePlay,
    ArrowLeft: () => seekBy(-10),
    ArrowRight: () => seekBy(10),
    KeyP: () => stepTrack(-1),
    KeyN: () => stepTrack(1),
    KeyM: () => { audio.muted = !audio.muted; }
  }[event.code];

  if (!action) return;

  event.preventDefault();
  action();
});

/* =====================================================================
   7. ТЕМА, ЯЗЫК, ЗАПУСК
   ===================================================================== */

function applyTheme(light) {
  document.documentElement.classList.toggle("light", light);

  setIcon($("themeButton"), light ? "moon" : "sun",
    light ? "Включить тёмную тему" : "Включить светлую тему");

  document.querySelector('meta[name="theme-color"]').content =
    light ? "#f1f6f0" : "#09170f";
}

$("themeButton").addEventListener("click", () => {
  const light = !document.documentElement.classList.contains("light");

  applyTheme(light);
  saveStorage("noor-simple-theme", light ? "light" : "dark");
});

/* Свет за решёткой следует за мышью. */

if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  $("hero").addEventListener("pointermove", event => {
    const box = $("hero").getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;

    /* Не пускаем свет под заголовок, чтобы текст оставался читаемым. */
    $("hero").style.setProperty("--lx", `${Math.max(68, Math.min(96, x))}%`);
    $("hero").style.setProperty("--ly", `${y}%`);
  });
}

$("skipLink").addEventListener("click", () => {
  content.focus();
  content.scrollIntoView();
});

document.querySelector(".hero-search").prepend(icon("search"));

/*
  Подписи в index.html: data-i18n переводит текст,
  data-i18n-label переводит подсказку и подпись для чтения с экрана.
*/

function applyLanguage() {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(node => {
    node.textContent = tr(node.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-label]").forEach(node => {
    const label = tr(node.dataset.i18nLabel);

    node.setAttribute("aria-label", label);
    if (node.tagName === "SELECT") node.title = label;
  });

  document.querySelectorAll("[data-label]").forEach(node => {
    node.title = tr(node.dataset.label);
    node.setAttribute("aria-label", node.title);
  });

  document.querySelectorAll("[data-lang]").forEach(node => {
    node.setAttribute("aria-pressed", String(node.dataset.lang === lang));
  });

  $("searchInput").placeholder = tr("Чтец или сура: Судайс, Ясин, 18");

  $("heroText").textContent = tf(
    "{0} и все 114 сур с арабским текстом и переводом на узбекский, русский и английский.",
    recitersCount(RECITERS.length)
  );

  $("quickSurahs").replaceChildren(...[18, 36, 55, 67].map(id =>
    h("a", { href: `#/surah/${id}` }, SURAHS[id - 1].name)));

  showRepeat();
  if (currentTrack) showPlayerTrack();
}

document.querySelectorAll("[data-lang]").forEach(node => {
  node.addEventListener("click", () => {
    const place = window.scrollY;

    lang = textLang = node.dataset.lang;
    saveStorage(LANG_KEY, lang);
    applyLanguage();
    syncHearts();
    openPage(false);
    window.scrollTo(0, place);
  });
});

$("searchInput").addEventListener("input", () => homeUpdate());

audio.volume = settings.volume;
$("speedSelect").value = String(settings.speed);

applyTheme(document.documentElement.classList.contains("light"));
applyLanguage();
showVolume();
syncHearts();
openPage();
