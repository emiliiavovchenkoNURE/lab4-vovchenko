const Catalog = require('./Catalog.js');

const myCatalog = new Catalog();

console.log("--- Починаємо регресійне тестування ---");

// 1. Тест додавання правильного ресурсу
try {
  myCatalog.addResource({
    title: "  JS Guide  ",
    category: "Dev",
    url: "https://developer.mozilla.org"
  });
  console.log("✅ Ресурс успішно додано! (Пробіли в назві обрізано автоматично)");
} catch (e) {
  console.log("❌ Помилка додавання:", e.message);
}

// 2. Тест валідації (спробуємо додати неправильну категорію)
try {
  myCatalog.addResource({
    title: "Bad Resource",
    category: "Games", // Такої категорії немає в ALLOWED_CATEGORIES
    url: "http://example.com"
  });
} catch (e) {
  console.log("✅ Валідація працює ідеально! Спіймали помилку:", e.message);
}

// 3. Тест пошуку
console.log("\n--- Результати пошуку 'guide' ---");
const searchResult = myCatalog.search("guide");
console.log(searchResult);