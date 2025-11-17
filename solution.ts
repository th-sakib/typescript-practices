type FormatValue = (
  value: string | number | boolean
) => string | number | boolean;
const formatValue: FormatValue = (value) => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else if (typeof value === "boolean") {
    return !value;
  }

  return value;
};

const getLength = (value: string | any[]): number => {
  if (typeof value === "string") {
    return value.length;
  }
  if (Array.isArray(value)) {
    return value.length;
  }

  return value;
};

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

interface Item {
  title: string;
  rating: number;
}
function filterByRating(items: Array<Item>): Array<Item> {
  const filteredItems = items.filter((item) => item.rating >= 4);
  return filteredItems;
}

interface IUser {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}
const filterActiveUsers = (users: Array<IUser>): Array<IUser> => {
  return users.filter((user) => user.isActive === true);
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
const printBookDetails = (book: Book): void => {
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${
      book.publishedYear
    }, Available: ${book.isAvailable ? "Yes" : "No"}`
  );
};
const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: false,
};

const getUniqueValues = (
  arr1: Array<string | number>,
  arr2: Array<string | number>
): Array<string | number> => {
  const combinedArray = [...arr1, ...arr2];

  const uniqueArray: Array<string | number> = [];
  let emptyIndex = 0;

  for (let i = 0; i < combinedArray.length; i++) {
    let canPush: boolean = true;
    const combinedArrayElement = combinedArray[i];

    for (let j = 0; j < uniqueArray.length; j++) {
      const uniqueArrayElement = uniqueArray[j];

      if (
        combinedArrayElement !== undefined &&
        combinedArrayElement === uniqueArrayElement
      ) {
        canPush = false;
        break;
      }
    }
    if (combinedArrayElement !== undefined && canPush) {
      uniqueArray[emptyIndex] = combinedArrayElement;
      emptyIndex++;
    }
  }

  return uniqueArray;
};

interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}
const calculateTotalPrice = (products: Array<Product>): number => {
  if (products.length === 0) return 0;

  const totalPrice = products.reduce((total, currentProduct) => {
    if (currentProduct.discount !== undefined) {
      const price = currentProduct.price * currentProduct.quantity;
      const discount = (price * currentProduct.discount) / 100;
      const priceAfterDiscount = price - discount;

      return total + priceAfterDiscount;
    }

    return total + currentProduct.price * currentProduct.quantity;
  }, 0);

  return totalPrice;
};
