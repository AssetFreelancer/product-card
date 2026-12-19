class Product {
  constructor(title, category, description, price) {
    this.title = title;
    this.category = category;
    this.description = description;
    this.price = price;
  }
  getProduct() {
    console.log(`Наименование: ${this.title}, Категория: ${this.category}, Описание: ${this.description}, Цена: ${this.price}`);
  }
}

class Mask extends Product {
  constructor(title, category, description, price, exposureTime) {
    super(title, category, description, price);
    this.exposureTime = exposureTime;
  }
  getInstruction() {
    super.getProduct();
    console.log(`Выдержка: ${this.exposureTime} минут`);
  }
}

const mousse = new Product("Увлажняющий мусс", "для нормальной кожи", "Глубоко увлажняют кожу лица, оставляя её мягкой и гладкой.", 
  '2750 ₽'
);

const mask = new Mask(
  "Увлажняющий мусс", "для нормальной кожи", "Глубоко увлажняют кожу лица, оставляя её мягкой и гладкой.", 
  '2750 ₽', 15
);

mousse.getProduct();
mask.getInstruction();