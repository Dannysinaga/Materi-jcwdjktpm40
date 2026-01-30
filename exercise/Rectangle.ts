let l=5;
let w=3;

console.log(l*w); 

//=====perimeter of rectangle====

console.log((l+w)*2);

//===== diameter, circumference and area of a circle===

let r= 5;
let pi=22/7;

const d= (2*r);
console.log(d);
const keliling =(2*r*pi);
console.log(keliling);
const luas =(pi*r**2);
console.log(luas);

//==== find angles of triangle if two angles are given ======

let a=80;
let b=65;

console.log(180-(a+b));

//====== convert days to years, months and days ===== 

const total_days = 400;
const fix_years = 365;
const fix_mounth = 30;
const years = Math.floor(total_days/fix_years);
let days_left = total_days % fix_years;
const mounth = Math.floor(days_left/fix_mounth);
days_left = days_left % fix_mounth;

console.log(
    `${total_days} days ==> ${years} years, ${mounth} mounth, ${days_left} day`;
);

// ======= difference between dates in days ======

const from_date= new date ("2022-01-01");
const to_date= new date ("2022-10-01");

    






  


