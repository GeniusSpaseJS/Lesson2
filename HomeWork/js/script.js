// Якщо змінна більше нуля - виведіть true, менше - false
//Перевірте це на варіантах  1, 0, -3.
// let a = 1;
// let b = 0;
// let c = -3;
// console.log(a > 0); //true
// console.log(b > 0); //false
// console.log(c > 0); //false
// console.log(a < 0); //false
// console.log(b < 0); //false
// console.log(c < 0); //true

// Якщо змінна ="test" - виведіть true,
// Перевірте це на варіантах  'test', "qwerty", true
// let a = "test";
// let b = "qwerty";
// let c = true;
// console.log(a === "test"); //true
// console.log(b === "test"); //false
// console.log(c === "test"); //false

// Якщо змінна більше 10 -  відніміть 5,
//менше - додайте 5, результат виведіть в консоль
//Перевірте це на варіантах  1, 10, 13.
// let a = 1;
// let b = 10;
// let c = 13;
// a > 10 ? console.log(a - 5) : console.log(a + 5);
// b > 10 ? console.log(b - 5) : console.log(b + 5);
// c > 10 ? console.log(c - 5) : console.log(c + 5);

//Зробіть сервіс який отримує число від 1 до 12
// виведіть місяць який дорівнює числу
// let month;
// const numMonth = prompt("writhe number of month");
// switch (numMonth) {
//   case "1":
//     month = "jan";
//     alert(month);
//     break;

//   case "2":
//     month = "feb";
//     alert(month);
//     break;

//   case "3":
//     month = "mar";
//     alert(month);
//     break;

//   case "4":
//     month = "apr";
//     alert(month);
//     break;

//   case "5":
//     month = "may";
//     alert(month);
//     break;

//   case "6":
//     month = "jun";
//     alert(month);
//     break;

//   case "7":
//     month = "jul";
//     alert(month);
//     break;

//   case "8":
//     month = "aug";
//     alert(month);
//     break;

//   case "9":
//     month = "sep";
//     alert(month);
//     break;

//   case "10":
//     month = "oct";
//     alert(month);
//     break;

//   case "11":
//     month = "nov";
//     alert(month);
//     break;

//   case "12":
//     month = "dec";
//     alert(month);
//     break;

//   default:
//     alert("Please enter a correct month number from 1 to 12");
//     break;
// }

//Зробіть сервіс який отримує тризначне число
//Поверніть користувачу сумму цих чисел
const num = prompt("Enter a three-digit number");
const a = Number(num[0]);
const b = Number(num[1]);
const c = Number(num[2]);
const sum = a + b + c;
alert(sum);
