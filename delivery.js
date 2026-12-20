// delivery.js - ითვლის მიტანის საფასურს შეკვეთის ღირებულების,მანძილის და წევრობის მიხედვით.
// Rules: უფასოა წევრებისთვის ან 50+ ლარიან შეკვეთაზე.საბაზისო 3 ლარი +0.50 ლარი კმ-ზე,

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;
// calculation
const baseFee = 3;
const perKm = 0.5;
let deliveryFee = baseFee + (distanceKm * perKm);

// decision
//თუ წევრია ან შეკვეთა >=50 ლარია,მიტანა უფასოა
let message = "";
let finalFee = deliveryFee;
if (isMember || orderTotal >= 50) {finalFee = 0;  message = "უფასო მიტანა";} 
    else {message = "ფასიანი მიტანა";}
// result
console.log(`შეკვეთა: ${orderTotal} ლარი, მანძილი: ${distanceKm} კმ, წევრი: ${isMember} -> ${message}. საბოლოო საფასური: ${finalFee} ლარი`);