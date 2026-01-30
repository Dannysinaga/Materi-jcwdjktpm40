// versi js
const message ="hello";

//versi ts 
const massage2 : string = "hello2";

//===== STRING BUILT IN METHOD======
const name: string= "BuBdi";
const hello: string= "hello world";

console.log(name.toLowerCase());
console.log(name.toUpperCase()); 
console.log(name. replace ("B", "P"));
console.log(name.replaceAll("B","P"));
console.log(name. split (""));
console.log(hello.split(" "));
console.log(hello.concat(" "));
console.log(name.concat(" ").concat(hello));
console.log(name + "  "+ hello);
console.log(name.slice (1));
console.log(name.slice (0,3));

//============ TAMPLATE LITERALS /TAMPLATE STRINGS======
const welcome: string ="Hello";
const nama: string = "Budi" ;

console.log(welcome + " "+ nama);
console.log(`${welcome} ${nama}`);

//=============== NUMBER VUILT IN METHOD ===============
const angka:string ="4000";

console.log(angka);
console.log(Number(angka));
console.log(parseInt(angka));
console.log(Number. MAX_VALUE);
console.log(Number.MIN_VALUE);

//========== STRING CONVERSION=============
const angka2: number =5000;

console.log(angka2);
console.log(String(angka2)); //CCONVERT TIPE DATA NUM KE STR 
console.log(angka2. toString()); //CCONVERT TIPE DATA NUM KE STR 

//========== BOOLEAN CONVERSION ===========

console.log(Boolean(1));
console.log(Boolean(0));
console.log(Boolean(-10));
console.log(Boolean(0.123123));
console.log(Boolean(""));
console.log(Boolean(" "));
console.log(Boolean("0"));
console.log(Boolean("true"));
console.log(Boolean("false"));

//================== DATE ===================
const now: Date = new Date();
console.log(now); 

console.log(now.getFullYear());
console.log(now.getMonth() +1 );
console.log(now.getDate());

now. setDate(10);
now. setMonth(2);
now. setFullYear(1990);

console.log(now);

//================== BASIC OPERATOR ===================
/*
    + -> pertambahan
    - -> perngurangan
    * -> perkalian
    / -> pembagian
    % -> modulo (sisa bagi)
    ** -> pangkat
*/

console.log(1 + 1);
console.log(4 - 1);
console.log(4 * 2);
console.log(9 % 2);
console.log(3 ** 2);

//================== MODIFY IN PLACE ===================

let n: number=4;

n+= 2; // -> n = n + 2

console.log(n)

//================== INCERMENT & DECREMENT ===================
let counter: number =3;

counter++
counter--
console.log(counter)

//================== POSTFIX & PREFIX ===================

let counter2 : number = 2;

console.log(counter2++); //postfix ( ditampilkan dulu hasilnya baru di tambah)
console.log(++counter2); //prefix (ditambahkan dulu hasilnya baru di tampilkan)

//================== COMPARISON OPERATOR ===================
/*
    == ( cuman cek valuenya saja)
    === (tipe data dan valuenya di cek)
    != (tidak sama dengan)
    > (lebih dari)
    < (kurang dari)
    >= (lebih dari sama dengan)
    <= (kurang dari sama dengan)
*/

console.log(2=="2");
console.log(2==="2");
console.log(2<5);
console.log(2>5);
console.log(5<5);
console.log(5<=5);
console.log (5!=5);

//================== MATH ===================
// Math ceil -> membulatkan angka ke atas
console.log(Math.ceil(4.2));
// math floor -> membulatkan angka ke floor
console.log(Math.floor(4.7));
// math round -> membulatkan ke angka terdekat
console.log(Math.round(4.7));
console.log(Math.round(4.3));
// math max -> mengembalikan angka terbesar dari sekumpulan angka
console.log(Math.max(10,17,8,60,100));
// math min -> mengembalikan angka terkecil dari sekumpulan angka
console.log(Math.min(10,17,8,60,100)); 
// math abs -> menghilangkan tanda negatif
console.log(Math.abs(-700));
// math random -> menghasilkan angka acak dari 0 - 1
console.log(Math.random());

// angka random dari 1-100
console.log(Math.floor(Math.random()*100)+1);

// angka random min value - max value
const min: number =10;
const max : number =27;
console.log(Math.floor(Math.random()*(max-min + 1 ))+min);

console.log("hello"); 



 
