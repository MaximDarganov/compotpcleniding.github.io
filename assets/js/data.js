// Static data for services, pricing, masters, reviews
window.COMPOT = {
  telegram: {
    botHandle: "@CompotPC_bot",
    botUrl: "https://t.me/CompotPC_bot",
    chatUrl: "https://t.me/CompotPC" // general contact if needed
  },
  services: [
    { id: "pc", title: "Ремонт ПК", desc: "Чистка, апгрейд, сборка, блок питания, BIOS", icon: "🖥️" },
    { id: "laptop", title: "Ноутбуки", desc: "Замена клавиатуры, батареи, матрицы, SSD", icon: "💻" },
    { id: "os", title: "Windows / macOS", desc: "Установка, настройка, драйверы, софт", icon: "🧩" },
    { id: "virus", title: "Вирусы", desc: "Удаление вирусов, защита, восстановление", icon: "🛡️" },
    { id: "data", title: "Данные", desc: "Восстановление данных, резервные копии", icon: "🗂️" },
    { id: "periph", title: "Периферия", desc: "Принтеры, роутеры, камеры, умный дом", icon: "🖨️" },
    { id: "solder", title: "Пайка", desc: "Чипы, разъёмы, шлейфы, BGA", icon: "🧰" },
    { id: "consult", title: "Консультации", desc: "Подбор ПК, апгрейд, оптимизация", icon: "💬" },
  ],
  pricing: {
    categories: [
      { id: "diagnostics", name: "Диагностика" },
      { id: "cleaning", name: "Чистка и обслуживание" },
      { id: "install", name: "Установка и настройка" },
      { id: "repair", name: "Ремонт и пайка" },
      { id: "data", name: "Данные" },
    ],
    devices: [
      { id: "pc", name: "ПК" },
      { id: "laptop", name: "Ноутбук" },
      { id: "aio", name: "Моноблок" },
      { id: "printer", name: "Принтер" },
    ],
    items: [
      { id: 1, category: "diagnostics", device: "pc", name: "Диагностика ПК", desc: "При выполнении работ — бесплатно", price: 0 },
      { id: 2, category: "diagnostics", device: "laptop", name: "Диагностика ноутбука", desc: "При выполнении работ — бесплатно", price: 0 },
      { id: 3, category: "cleaning", device: "pc", name: "Чистка ПК + термопаста", desc: "С разбором и обслуживанием", price: 1800 },
      { id: 4, category: "cleaning", device: "laptop", name: "Чистка ноутбука", desc: "С разбором системы охлаждения", price: 2200 },
      { id: 5, category: "install", device: "pc", name: "Установка Windows", desc: "Лицензия клиента или наша по запросу", price: 2000 },
      { id: 6, category: "install", device: "pc", name: "Драйверы и софт", desc: "Стандартный набор + обновления", price: 900 },
      { id: 7, category: "repair", device: "pc", name: "Замена блока питания", desc: "Работа без стоимости детали", price: 1200 },
      { id: 8, category: "repair", device: "laptop", name: "Замена клавиатуры", desc: "Работа без стоимости клавиатуры", price: 1800 },
      { id: 9, category: "data", device: "pc", name: "Восстановление данных (баз.)", desc: "Карты, флешки, HDD, SSD", price: 2500 },
      { id: 10, category: "install", device: "printer", name: "Настройка принтера", desc: "Подключение и конфигурация", price: 1200 },
    ]
  },
  masters: {
    districts: [
      "Фестивальный", "Юбилейный", "Центральный", "Пашковский", "Комсомольский", "Славянский"
    ],
    skills: [
      "ПК", "Ноутбуки", "Пайка", "Принтеры", "Данные", "Сети"
    ],
    items: [
      { id: 1, name: "Иван П.", rating: 4.98, jobs: 680, district: "Фестивальный", skills: ["ПК","Сети"], bio: "Апгрейды, сборки и быстрые выезды." },
      { id: 2, name: "Степан Р.", rating: 4.95, jobs: 540, district: "Юбилейный", skills: ["Ноутбуки","Пайка"], bio: "Люблю сложные кейсы, BGA — как суши." },
      { id: 3, name: "Марина С.", rating: 4.92, jobs: 410, district: "Центральный", skills: ["Данные","ПК"], bio: "Спасаю фото и не только." },
      { id: 4, name: "Олег К.", rating: 4.97, jobs: 720, district: "Пашковский", skills: ["Принтеры","Сети"], bio: "Лазерники шепчут моё имя." },
      { id: 5, name: "Сергей Н.", rating: 4.93, jobs: 350, district: "Комсомольский", skills: ["ПК","Ноутбуки"], bio: "Помогу ноуту дышать полной турбиной." },
      { id: 6, name: "Анна Д.", rating: 4.96, jobs: 610, district: "Славянский", skills: ["Ноутбуки","Данные"], bio: "Осторожно: возвращаю исчезнувшие файлы." }
    ]
  },
  reviews: [
    { name: "Александр", text: "Поменяли БП и всё почистили. ПК наконец-то не греется.", stars: 5 },
    { name: "Екатерина", text: "Через бота определили проблему, мастер приехал через час.", stars: 5 },
    { name: "Константин", text: "Данные с флешки спасли, хотя уже не надеялся.", stars: 5 },
    { name: "Жанна", text: "Ноутбук после чистки как новый. Спасибо!", stars: 5 },
    { name: "Марк", text: "Нравится, что цены у всех одинаковые. Чётко.", stars: 5 },
    { name: "Дмитрий", text: "Настроили принтер и сеть в офисе — быстро и аккуратно.", stars: 5 }
  ]
};


