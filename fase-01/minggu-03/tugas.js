const nama1 = "Kopi";
const harga1 = 25000;
const jumlah1 = 2;

const nama2 = "teh";
const harga2 = 15000;
const jumlah2 = 2;

const nama3 = "nasi telur";
const harga3 = 20000;
const jumlah3 = 4;

let total  =  (harga1*jumlah1)+(harga2*jumlah2)+(harga3*jumlah3);
let diskon =  total*0.10;
let bayar  =  total-diskon;

console.log("===== Struk Belanja =====");
console.log(nama1,"x",jumlah1,harga1,"=",harga1*jumlah1);
console.log(nama2,"x",jumlah2,harga2,"=",harga2*jumlah2);
console.log(nama3,"x",jumlah3,harga3,"=",harga3*jumlah3);
console.log("-------------------------");
console.log("Total = ",total);
console.log("Diskon 10% = ",diskon);
console.log("Total bayar = ",bayar);
console.log("=========================");