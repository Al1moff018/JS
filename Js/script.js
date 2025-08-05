let nameF = 'John Doe';
console.log(nameF);
let userInfoName = prompt("Enter your name: ");
let userInfoSurname = prompt("Enter your Surname: ");
alert(userInfoName + ' ' + userInfoSurname);
let birthYear = prompt("Tug'ilgan yilingizni kiriting:");
let currentYear = 2025;
let age = currentYear - birthYear;
alert("Siz " + age + " yoshda ekansiz!");
let soat = 60;
let minut = soat * 60;
let sekund = soat * 3600;
let millisekund = soat * 3600 * 1000; 
console.log(soat + " soat:");
console.log("Minut: " + minut);
console.log("Sekund: " + sekund);
console.log("Millisekund: " + millisekund);
let a = 5;
let b = 5;
let c = a*b;
console.log("Natija: " + c);
let g = 400005;
let h = 5001290189;
let l = (a+b)/2;
console.log("Natija: " + c);
let s = 26;
let k = 13;
let u = 10;
let d = (a+b)/2;
console.log("Natija: " + d);
let ifodaX = 4 > 3 && 10 < 12 //true
let ifodaY = 4 > 3 && 10 > 12 //false
let ifodaZ = 4 > 3 || 10 < 12 //true
let ifodaAB = 4 > 3 || 10 > 12 //true
let ifodaAC = !(4 > 3) //false
let ifodaAD = !(4 < 3) //true
let ifodaAA = !(false) //true
let ifodaAX = !(4 > 3 && 10 < 12) //false
let ifodaAY = !(4 > 3 && 10 > 12) //true
let ifodaAU = !(4 === '4') //true
let name = prompt("name: ");
if (name.length >= 7) {
    console.log("ismmingiz uzun");   
} else {
    console.log("ismmingiz qisqa");
}
let ism = prompt("Ismingizni kiriting:");
let familiya = prompt("Familiyangizni kiriting:");
let ismUzunlik = ism.length;
let familiyaUzunlik = familiya.length;
if (ismUzunlik > familiyaUzunlik) {
    console.log("Ismingiz uzun");
} else if (familiyaUzunlik > ismUzunlik) {
    console.log("Familiyangiz uzun");
} else {
    console.log("Ikkalasi teng");
}
let kunRaqami = prompt("1-7 oralig'ida raqam kiriting:");
kunRaqami = Number(kunRaqami);
if (kunRaqami === 1) {
    console.log("Dushanba");
} else if (kunRaqami === 2) {
    console.log("Seshanba");
} else if (kunRaqami === 3) {
    console.log("Chorshanba");
} else if (kunRaqami === 4) {
    console.log("Payshanba");
} else if (kunRaqami === 5) {
    console.log("Juma");
} else if (kunRaqami === 6) {
    console.log("Shanba");
} else if (kunRaqami === 7) {
    console.log("Yakshanba");
} else {
    console.log("Bunday hafta kuni yo'q! Iltimos, 1 dan 7 gacha bo'lgan raqam kiriting.");
}