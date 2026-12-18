// Каталог макета. Названия — по тому, что видно на фото. Цены, размеры и наличие — пример.
const CATS = [
  ['all', 'Всё', 'rail'], ['jackets', 'Куртки', 'furjacket'], ['shirts', 'Рубашки', 'hero'],
  ['tees', 'Футболки', 'tee1'], ['sport', 'Спортивки', 'hoodie'], ['pants', 'Брюки', 'boss'], ['shoes', 'Обувь', 'doucals']
];
const WEAR = ['S', 'M', 'L', 'XL', 'XXL'], FEET = ['40', '41', '42', '43', '44', '45'];
// id, name, brand, cat, price, old, img[], pos (что держать в кадре), out — размеры, которых нет
const ITEMS = [
  { id: 'bugatti', name: 'Куртка с меховым воротником', brand: 'bugatti', cat: 'jackets', price: 32900, img: ['bugatti'], pos: '50% 12%', out: ['S'], isNew: 1 },
  { id: 'tee', name: 'Футболка однотонная', cat: 'tees', price: 4900, pos: '50% 40%', out: ['XXL'],
    colors: [['Бордо', '#5b0f35', 'tee1'], ['Синий', '#14285c', 'tee2'], ['Морская волна', '#14709a', 'tee3'], ['Красный', '#8c1620', 'tee4'], ['Тёмно-синий', '#10142f', 'tee5'], ['Чёрный', '#17121a', 'tee6']] },
  { id: 'doucals', name: 'Кеды из трикотажа и кожи', brand: "Doucal's", cat: 'shoes', price: 28900, img: ['doucals', 'doucals2', 'doucals3'], pos: '50% 50%', out: ['40'], isNew: 1 },
  { id: 'shirt', name: 'Рубашка бордовая', cat: 'shirts', price: 8900, img: ['hero'], pos: '50% 88%', out: [] },
  { id: 'karl', name: 'Спортивный костюм серый', brand: 'Karl Lagerfeld', cat: 'sport', price: 34900, img: ['karl'], pos: '50% 0%', out: ['M'], isNew: 1 },
  { id: 'furjacket', name: 'Куртка утеплённая графитовая', cat: 'jackets', price: 27900, img: ['furjacket'], pos: '50% 45%', out: [] },
  { id: 'loafers', name: 'Лоферы синие', cat: 'shoes', price: 14900, img: ['loafers'], pos: '50% 62%', out: ['45'] },
  { id: 'polo', name: 'Поло красное на молнии', cat: 'tees', price: 7900, old: 9900, img: ['polo2', 'polo'], pos: '50% 55%', out: ['S'] },
  { id: 'boss', name: 'Брюки коричневые', brand: 'BOSS', cat: 'pants', price: 18900, img: ['boss'], pos: '50% 72%', out: [] },
  { id: 'coat', name: 'Пальто серое', cat: 'jackets', price: 29900, old: 36900, img: ['coat'], pos: '50% 35%', out: ['XXL'] },
  { id: 'sun68', name: 'Кроссовки', brand: 'SUN68', cat: 'shoes', price: 16900, img: ['sun68'], pos: '50% 78%', out: [] },
  { id: 'print', name: 'Рубашка с принтом', cat: 'shirts', price: 8500, img: ['print'], pos: '50% 18%', out: [] },
  { id: 'hoodie', name: 'Костюм с капюшоном коричневый', cat: 'sport', price: 21900, img: ['hoodie'], pos: '50% 20%', out: ['S'] },
  { id: 'runner', name: 'Кроссовки серые с бордовым', cat: 'shoes', price: 26900, img: ['runner', 'runner2', 'runner3'], pos: '50% 60%', out: ['41'] },
  { id: 'vest', name: 'Жилет на молнии', cat: 'jackets', price: 12900, img: ['vest'], pos: '50% 20%', out: [] },
  { id: 'check', name: 'Рубашка в клетку', cat: 'shirts', price: 7900, img: ['check'], pos: '50% 45%', out: ['XXL'] },
  { id: 'trail', name: 'Кроссовки на рельефной подошве', cat: 'shoes', price: 24900, img: ['trail'], pos: '50% 88%', out: [] },
  { id: 'karlshoe', name: 'Кроссовки чёрно-белые', brand: 'Karl Lagerfeld', cat: 'shoes', price: 22900, img: ['karlshoe'], pos: '50% 82%', out: ['44'] },
  { id: 'navy', name: 'Кеды тёмно-синие на белой подошве', cat: 'shoes', price: 15900, img: ['navy'], pos: '50% 62%', out: [] }
];
const PINS = [['polo', 70, 41], ['loafers', 78, 81]]; // точки на фото образа, %
const REELS = [
  ['reel1', '775 тыс.', 'DdzD9HStIfN'], ['reel2', '5 257', 'DfpJAtdNtuM'], ['reel3', '2 084', 'DeqffUAtz_o'], ['reel4', '1 688', 'DeqeljWNcu7']
];
const SHOP = { addr: 'Махачкала, ул. Ирчи Казака, 40', hours: '10:00–23:00', tel: '+7 988 274-55-99', map: 'https://2gis.ru/makhachkala/firm/70000001032982202', ig: 'https://www.instagram.com/metr_men/' };
// Готовые образы: название и вещи из каталога (у всех вещей есть полный размерный ряд)
const SETS = [['На работу', ['shirt', 'boss', 'navy']], ['На выходные', ['vest', 'boss', 'sun68']], ['На холод', ['furjacket', 'boss', 'trail']]];
