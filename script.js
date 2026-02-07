const name = "Giorgi";
const lastName = "Samsonidze";

const age = 24;
const year = 2026;

const arr1 = ["Banana", "Apple", 50, name, lastName, age, year];

console.log(arr1);

// შექმენით arr2, რომელშიც იქნება ორი string, ორი number,
// ორი ცვლადი და ამობეჭდეთ მთლიანი array კონსოლში

console.log(arr1[0]);
console.log(arr1[3], 25, "Hello", 60, arr1[0]);

let number = 24;
number = 25;

console.log(number);

arr1[0] = "Changed";

console.log(arr1[0]);

// -------------------------

const arr3 = ["Apple", "Orange", "Banana"];

console.log(arr3);

console.log(arr3[0]);

console.log("Index of Orange is: ", arr3.indexOf("Orange"));

console.log(arr3.includes("Orange"));
console.log(arr3.includes("RED"));
console.log(arr3.includes("orange"));

// შექმენით ახალი array, დაარქვით მას cars. მასში უნდა იყოს 4 სხვადასხვა
// ელემენტი. if-ის გამოყენებით შეამოწმეთ თუ მასში შედის "Porsche" და
// ამობეჭდეთ მისი ინდექსი

const cars = ["BMW", "Mercedes", "Ford"];

if (cars.includes("Porsche")) {
  console.log("Porsche's index is:", cars.indexOf("Porsche"));
} else {
  console.log("Porsche is not here");
}

// შექმენით ახალი array სახელად fruits. მასში იყოს 4 ელემენტი - "Apple",
// "Banana", "Pineapple", "Pomogrenade". if-ის გამოყენებით შეამოწმეთ
// თუ მასში შედის "Banana" და ამობეჭდეთ მისი ინდექსი, სხვა შემთხვევაში
// ამობეჭდეთ, "Banana is not part of the array"

let favMovie = "Batman";

console.log(favMovie);

let upperCased = favMovie.toUpperCase();

console.log(upperCased);

const cars2 = ["BMW", "Mercedes", "Ford"];

cars2[1] = cars2[1].toUpperCase();

console.log(cars2[1]);

let whiteSpace = "     Hello Friend    ";

console.log(whiteSpace);

whiteSpace = whiteSpace.trim();
console.log(whiteSpace);

const specialArray = ["age", "Year", "Something", 2026];

let arrayLength = specialArray.length;

console.log(arrayLength);

console.log(typeof arrayLength);

console.log(specialArray[arrayLength - 1]);

const uniqueName = "Kepler";

console.log(uniqueName, "is 2 years old");
console.log(`${uniqueName} is 2 years old`);

// შექმენით საყვარელი თამაშის ცვლადი(favGame), და კონსოლში დაწერეთ -
//  ჩემი საყვარელი თამაშია .... ბექთიქების დახმარებით
