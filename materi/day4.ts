//======= ARRAY ========

const arr = []; // cara 1
const arr2 = new Array(); // cara 2

const arrayOfString: string[] = ["A", "B", "C", "D"];
console.log(arrayOfString[2]);
const arrayOfNumber: number[] = [1, 2, 3, 4, 10, 100];
const array: (string | number)[] = ["A", "B", "C", "D", 102];

//==== contoh object======
interface Student {
  age: number;
  name: string;
}
const siswa: Student = { name: "budi", age: 12 };
console.log(siswa.name); // cara 1
console.log(siswa["age"]); // cara 2

type Student2 = {
  age: number;
  name: string;
};
const siswa2: Student2 = { name: "budi", age: 12 };

interface Siswa extends Student {
  hobby: string;
}

const siswa3: Siswa = {
  age: 12,
  name: "budi",
  hobby: "mancing",
};
// array of object

const students: Student[] = [
  { name: "jack", age: 20 },
  { name: "udin", age: 19 },
  { name: "joko", age: 17 },
  { name: "siti", age: 21 },
];

console.log(students[2].name); // menggaksess objeck tetapi tidak semuanya
console.log(students[2]); // contoh jika tidak menggunakan ".name "

// ================= FOR OF =================
const fruits: string[] = ["Apple", "Banana", "Orange"];

for (const fruit of fruits) {
  console.log(fruit);
}
// jika memakai perulangan biasa
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// ================= FUNCTION =================
// 1. function declaration
/* 
    function namaFunc(){
        //logic
    }
*/

function square() {
  return 5 * 5;
}
const result = square();
console.log(result);

// 2. funcition expression
/*
    const namaFunc = function (){
        //logic
    }
*/
const square2 = function () {
  return 5 * 5;
};
console.log(square2());

//======== FUNCTION SCOPE =============
// VARIABLE YANG DI DEFINE DIDALAM FUNCTION, HANYA BISA DIAKSES DI DALAM FUNC TERSEBUT

function gretting() {
  const hello: string = "Hello";
  console.log(hello);
  return hello;
}
gretting();

//======== PARAMETER & ARGUMENT =============
// parameter -> variable yang mewakili value dari argument yang dimasukkan
// argument -> value yang dimasukkan saat pemanggilan function

function gretting2(name: string, company?: string) {
  const hello: string = "Hello";

  if (company) {
    return hello + name + "" + company;
  } else {
    return hello + name;
  }
}
console.log(gretting2(" joko ", "Grab"));
console.log(gretting2(" Siti ", "Gojek"));
console.log(gretting2(" Budi "));

//======== DEFAULT PARAMETER =============

function multiply(a: number, b: number = 10) {
  console.log(a);
  console.log(b);

  return a * b;
}
multiply(5, 2);
multiply(5);

//======== REST PARAMETER =============

function myFunc(a: number, b: number, ...c: number[]) {
  console.log(a);
  console.log(b);
  console.log(c);
}

myFunc(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

//======== NESTED FUNCTION =============
//fungsi yang berada di dalam fungsi
// inner function -> bisa mengakses parameter dari outer function
// outer function -> tidak bisa mengaskes parameter dari inner function

function getMassage(firstName: string) {
  function sayHello() {
    return "Hello " + firstName + ", ";
  }
  function welcome() {
    return "welcome to purwadhika";
  }
  return sayHello() + welcome();
}

console.log(getMassage("Brandon"));

// ============== RECRUSIVE ==========
//fungsi yang memanggil dirinya sendiri

function countdown(angka: number) {
  console.log(angka);

  let nextNumber = angka - 1;

  if (nextNumber > 0) {
    countdown(nextNumber);
  }
}
countdown(10);

// ============== ARROW ==========
//Shortcut untruk menuliskan function expression

// function expression
const square3 = function (angka: number) {
  return angka * angka;
};

//arrow function
const square4 = (angka: number) => {
  return angka * angka;
};

// bisa disingkat kalau cuman 1 line
const square5 = (angka: number) => angka * angka;

// ============== ARRAY BUILT IN METHOD ==========
// JOIN -> menggabungkan value yang ada dalam aray ke bentuk string
const word: string[] = ["hello", "world"];
console.log(word.join(" "));

// POP -> menghilangkan value paling akhir dalam array
const words2: string[] = ["hello", "world", "test"];
console.log(words2);
words2.pop();
console.log(words2);

//SHIFT -> menghilangkan value paling depan dalam array
const words3: string[] = ["hello", "world", "test"];
console.log(words3);
words3.shift();
console.log(words3);

//UNSHIFT -> menambahkan value ke urutan paling depan
const words4: string[] = ["hello", "world", "test"];
console.log(words4);
words4.unshift("joko");
console.log(words4);

//PUSH -> menambahkan value ke urutan paling akhir array
const words5: string[] = ["hello", "world", "test"];
console.log(words5);
words4.push("siti");
console.log(words5);

// SPLICE -> menghapus, mengganti atau menambahkan value pada array
// syntax -> splice(startIndex, brpYgMauDiDelete, item)

const mounths: string[] = ["jan", "mar", "apr", "jun"];

//menmbahkan data
mounths.splice(1, 0, "feb");
console.log(mounths);

// menghapus data
mounths.splice(4, 1);
console.log(mounths);

//edit data
mounths.splice(3, 1, "may");
console.log(mounths);

// SORT -> mengurutkan isi array berupa string atau number
const fruits2: string[] = ["Banana", "Orange", "Apple", "Manggo"];
fruits2.sort();
console.log(fruits2);
console.log(fruits2.reverse());

const numbers: number[] = [4, 9, 3, 7, 2, 5, 10];
numbers.sort((a, b) => a - b); //asc
// numbers.sort((a,b)) => b-a); //desc
console.log(numbers);

// INCLUDES -> mengcek value pada array ada atau tidak. Hasil retunnya adalah boolean
const fruits3: string[] = ["Banana", "Orange", "Apple"];
console.log(fruits3.includes("Banana"));
console.log(fruits3.includes("Manggo"));

// MAP -> melakukan looping pada array dan akan mereturn array baru
const points: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const result2 = points.map((point, index) => {
  console.log(index);
  return point * 2;
});

console.log(result2);
// contoh
const students2 = [
  { id: 1, name: "budi" },
  { id: 2, name: "joko" },
  { id: 3, name: "siti" },
  { id: 4, name: "jack" },
];

const result3 = students2.map((student) => {
  return student.id;
});
console.log(result3);

// filter -> melakukan looping pada array dan menghasilkan array baru berdasarakan kondisi pada return functionnya

const points2: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const result5 = points2.filter((points) => {
  return points % 2 === 0;
});
console.log(result5);

const ages: number[] = [12, 34, 56, 20, 17, 19, 10];

const result6 = ages.filter((age) => {
  return age >= 17;
});

console.log(result6);
// foreach -> melakukan looping pada array dan tidak mereturn array baru
const fruits4: string[] = ["Banana", "Orange", "Apple"];

fruits4.forEach((fruit) => {
  console.log(fruit);
});

// FIND -> Mencari value yang ditemukan pertama kali dalam array
const ages2: number[] = [12, 34, 56, 20, 17, 19, 10];

const result7 = ages2.find((age) => {
  return age === 34;
});

console.log(result7);

// FINDINDEX ->

const students3 = [
  { id: 1, name: "budi" },
  { id: 2, name: "joko" },
  { id: 3, name: "siti" },
  { id: 4, name: "jack" },
];
const result8 = students3.findIndex((student) => {
  return student.id === 37;
});
console.log(result8);

console.log(result8);

// REDUCE ->

const number2: number[] = [100, 200, 300, 400, 500];

const result9 = number2.reduce((a, b) => {
  return a + b;
});

console.log(result9);
