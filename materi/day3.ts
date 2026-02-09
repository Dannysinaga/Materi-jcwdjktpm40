//======== IF STATMENT======
//SYNTAX
/*
    if(condition){
        code block
    }
*/

const age: number = 20;

if (age >= 17) {
  console.log("anda bisa membuat ktp");
}

//======== ELSE STATMENT======
// BACKUP PLAN DARI IF STATMENT

const age2: number = 10;
if (age2 >= 17) {
  console.log("anda bisa membuat ktp");
} else {
  console.log("anda belum bisa buat ktp");
}

//======== ELSE IF STATMENT======

const grade: string = "A";

if (grade ==="A"){
    console.log("nilai bagus");
}else if (grade === "B"){
    console.log("nilai lumayan");
}else if (grade === "C"){
    console.log("nilai buruk");
}else{
    console.log("nilai tidak diketahui");
}
//======== SWITCH CASE======
//SYNTAX
/*
    switch(value){
        case "value1":
            //add code here
            break;
         case "value2":
            //add code here
            break;
        case "value3":
            //add code here
            break;
        default:
            //add code here
            break;   
    }
*/

const day: string = "senin";

switch (day){
    case "senin":
        console.log("hari senin");
        break
    case "selasa":
        console.log("hari selasa");
        break
    case "rabu":
        console.log("hari rabu");
        break
    default:
        console.log("hari tidak ditemukan");
        break
}
//======== LOGIC OPERATOR======
//&& -> and
// || -> or
// ! -> not

// AND -> harus kedua kondisinya bernilai true agar menghasilkan nilai true
const umur : number = 20;
const punyaSim = true;

if(umur >=17 && punyaSim == true) {
    console.log("boleh bawa kendaraan");
}else{
    console.log("belum boleh bawa kendaraan");
}

// OR-> KALAU SALAH SATU ADA YANG NILAINYA TRUE, AKAN MENGHASILKAN NILAI TRUE
const car: string ="mercy";

if(car =="mercy" || car === "bmw"){
    console.log("mobil eropa");
}else {
    console.log("mobil jepang");
}

const hp:string = "hp samsung";

if(hp =="hp samsung" || hp === "hp apple"){

    console.log("hp samsung");

}else {

    console.log("hp apple");

}

//NOT -> MEMBALIKKAN NILAI BOOLEAN
const isSunny: boolean = false;
const isRainning: boolean = !isSunny;

console.log(isSunny);
console.log(isRainning);

//========== TERNARY OPERATOR ===========
// shortcut untuk if else condition
// condition ? true : false

const str:string = "javascript";

// cara panjang
if(str == "javascript"){
    console.log("javascript");
}else{
    console.log("not javascript");
}

// cara pemdek 
console.log(str === "javascript" ? "javascript" : "not javascript");

//======== loop statment (perulangan) ===========

// tipe loop : for loop,while loop, do while loop

// FOR LOOP-> PUNYA 3 STATMENT
// statmen 1 -> menginisialiasikan variabel dari looping itu sendiri
// statment 2-> mendefine kondisi dari looping tsb
// statment 3-> kode yang akan di eksekusi diakhir setiap iterasi

/* 
    for(statment1;statmen2;statmen3){
        code block yang akan diulang
    }
*/

//looping 10x 
for(let i=0; i<10; i++){
    console.log("hello");
}

//nested loop 
for(let i=0; i<10; i++){
    for (let j=0; j<10; j++){
        console.log("hello");
    }
}
 