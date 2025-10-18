// alert("hello from eksternal javascript");
// //variable
// let psti = "unggul";

// const phi = 3.14;

// let number = 3;
// console.log(number);
// console.log(psti);

// number = 7;
// console.log(number);

// const upi = "unggul";
// console.log("kelas b");

// let s = 6;

// let luasPersegi = s*s;
// console.log(luasPersegi);

// // let r = 3;
// // let luasLingkaran = phi * r * r;
// // console.log(luasLingkaran);

// // let r = prompt("Nilai jari-jari:");
// // let luasLingkaran= phi * r ** 2 ;
// // alert(Luas Lingkaran dengan jari-jari ${r} adalah ${luasLingkaran});

// let a = 2;
// let z = "2";

// if (a===z) {
//     console.log("Hallo from if");
// }else if (a>=z) {
//     console.log("Hallo from else if");
// }else {
//     console.log("Hallo from else");
// }

// a = 2
// switch (a) {
//     case 1:
//         console.log("1")
//         break;
//     case 2:
//         console.log("2")
//         break;
//     default:
//         console.log("lebih dari 3")
//         break;
// }
// !false ? console.log("true") : console.log("false");
// for (let i = 0; i < 10 ; i++) {
//     console.log(i);
// }

// function luasLingkaran(r){
//     const phi = 3.16;
//     return phi * r ** 2;
// }
let luasLingkaran = (r) => {
    const phi = 3.14;
    return phi * r** 2;
};

console.log(luasLingkaran(10));

function SayHello(){
console.log("hello");
}

const fruits = ["banana", "watermelon", "papaya"];
console.log(fruits[2]);
fruits.push("apple");
fruits.push("melon");
console.log(fruits);
console.log(fruits.length);
fruits.pop();
console.log(fruits);
fruits.forEach((fruit) => {
    console.log(fruit)
});