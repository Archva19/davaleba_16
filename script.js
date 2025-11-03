// 1.

function multiply(a,b){
    return a * b;
}

let multiplyResult = multiply(5, 8)
console.log(multiplyResult);

// 2.

function checkAge(age){
    if(age >= 18){
        return "შენ ხარ სრულწლოვანი";
    }
    return "შენ ხარ არასრულწლოვანი";
}

let ageStatus = checkAge(25);
console.log(ageStatus);

// 3.

function isEvenOrOdd(num){
    if (num % 2 === 0){
        return "ეს რიცხვი ლუწია";
    }
    return "ეს რიცხვი კენტია";
}

console.log(isEvenOrOdd(23));

// 4.

let dayNumber = 5;

switch (dayNumber) {
    case 1:
        console.log ("ორშაბათი");
        break;
    case 2:
        console.log ("სამშაბათი");
        break;
    case 3:
        console.log ("ოთხშაბათი");
        break;
    case 4:
        console.log ("ხუთშაბათი");
        break;
    case 5:
        console.log ("პარასკევი");
        break;
    case 6:
        console.log ("შაბათი");
        break;
    case 7:
        console.log ("კვირა");
        break;
    default: 
        console.log(`${dayNumber} არ არის დღე`)
}

// 5.

function compareNumbers(a,b){
    if (a > b){
        return "პირველი რიცხვი უფრო დიდია";
    } else if (a < b){
        return "მეორე რიცხვი უფრო დიდია";
    }
    return "ორივე რიცხვი ტოლია";
}

console.log(compareNumbers(4, 10));
console.log(compareNumbers(20, 7));
console.log(compareNumbers(14, 14));

// 6.

function switchCalculator(a, b, operator) {
  if (operator === "+") {
    return a + b;
  } else if (operator === "-") {
    return a - b;
  } else if (operator === "*") {
    return a * b;
  } else if (operator === "/") {
    return a / b;
  }
}

let calc_result1 = switchCalculator(2, 10, "+");
let calc_result2 = switchCalculator(2, 10, "-");
let calc_result3 = switchCalculator(2, 10, "*");
let calc_result4 = switchCalculator(2, 10, "/");

console.log(calc_result1);
console.log(calc_result2);
console.log(calc_result3);
console.log(calc_result4);

// 7.

function celsiusToFahrenheit(celsius){
    return celsius * 9 / 5 + 32;
}

let fahrenheitResult = celsiusToFahrenheit(40);
console.log(fahrenheitResult);

// 8.

function findMax(a, b, c){
    let max = a;
    if (b > max){
        max = b;
    }
    if (c > max){
        max = c;
    }
    return max;
}

let maxNumber = findMax(2, 50, 23);
console.log(maxNumber);

// 9.

function checkSign(num){
    if (num > 0){
        return "ეს რიცხვი დადებითია";
    }
    return "ეს რიცხვი უარყოფითია";
}

console.log(checkSign(-2));

// 10.

let monthNumber = 5;

switch (monthNumber) {
    case 1:
        console.log ("იანვარი");
        break;
    case 2:
        console.log ("თებერვალი");
        break;
    case 3:
        console.log ("მარტი");
        break;
    case 4:
        console.log ("აპრილი");
        break;
    case 5:
        console.log ("მაისი");
        break;
    case 6:
        console.log ("ივნისი");
        break;
    case 7:
        console.log ("ივლისი");
        break;
    case 8:
        console.log ("აგვისტო");
        break;
    case 9:
        console.log ("სექტემბერი");
        break;
    case 10:
        console.log ("ოქტომბერი");
        break;
    case 11:
        console.log ("ნოემბერი");
        break;
    case 12:
        console.log ("დეკემბერი");
        break;
    default: 
        console.log(`${monthNumber} არ არის თვე`)
}

// 11.

function  multiplyIfGreaterThanFive(num){
    if (num >= 5){
        return num * 10;
    }
    return "რიცხვი მცირეა";
}

let result1 = multiplyIfGreaterThanFive(2);
let result2 = multiplyIfGreaterThanFive(7);
console.log(result1);
console.log(result2);

// 12.

function getSeason(seasonNumber) {
  if (seasonNumber === 1) {
    return "გაზაფხული";
  } else if (seasonNumber === 2) {
    return "ზაფხული";
  } else if (seasonNumber === 3) {
    return "შემოდგომა";
  } else if (seasonNumber === 4) {
    return "ზამთარი";
  }
}

let season = getSeason(4);
console.log(season);

// 13.

function checkPrice(price) {
  if (price > 100) {
    return "ფასი მაღალია";
  }
  return "ფასი ნორმალურია";
}

let PriceStatus = checkPrice(150);
console.log(PriceStatus);

// 14.

let operator = "*";
let a = 5;
let b = 10;

switch (operator) {
    case "*":
        console.log(a * b);
        break;
    case "/":
        console.log(a / b);
        break;
    case "+":
        console.log(a + b);
        break;
    case "-":
        console.log(a - b);
        break;
    default:
        console.log(`${operator} არ არის ოპერატორი`);
}

// 15.

function positiveSum(a, b) {
  if (a > 0 && b > 0) {
    return a + b;
  }
  return "მინიმუმ ერთი რიცხვი უარყოფითია";
}

console.log(positiveSum(10, 2));
console.log(positiveSum(10, -2));
