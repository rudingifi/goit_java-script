// const phoneNumbers = [
//     "0661234567",
//     "0632345678",
//     "0973456789",
//     "0664567890",
//     "0635678901",
//     "0976789012",
//     "0667890123",
//     "0638901234",
//     "0979012345",
//     "0661122334",
//     "0632233445",
//     "0973344556",
//     "0664455667",
//     "0635566778",
//     "0976677889",
//     "0667788990",
//     "0638899001",
//     "0979900112",
//     "0661010101",
//     "0632020202",
//     "0973030303",
//     "0664040404",
//     "0635050505",
//     "0976060606",
//     "0667070707",
//     "0638080808",
//     "0979090909",
//     "0661112223",
//     "0632223334",
//     "0973334445",
//     "0664445556",
//     "0635556667",
//     "0976667778",
//     "0667778889",
//     "0638889990",
//     "0979990001",
//     "0661231231",
//     "0632342342",
//     "0973453453",
//     "0664564564",
//     "0635675675",
//     "0976786786",
//     "0667897897",
//     "0638908908",
//     "0979019019",
//     "0661357913",
//     "0632468024",
//     "0973579135",
//     "0664680246",
//     "0635791357"
// ];

// // console.log(phoneNumbers);

// const kievstar = [];
// const vodafon = [];
// const live = [];

// for(let i of phoneNumbers){
//     if(i .startsWith(`066`)){
//         vodafon.push(i);
//     }else if(i .startsWith(`063`)){
//         live.push(i);
//     }else if(i .startsWith(`097`)){
//         kievstar.push(i);
//     }
    
    
    
// }
// console.log(kievstar);
// console.log(vodafon);
// console.log(live);



// function changeCase (text){
//     let res = "";
//     for(const letter of text){
//         // console.log(letter);
        
//         if(letter === letter.toLowerCase()){
//             console.log(letter);
//             res += letter.toUpperCase()
//         }else{
//             res += letter.toLowerCase()
//         }
//     }
//     return res
// // console.log(text);

// } ;

// // Напиши функцию changeCase(string) яка замінює регістр кожного символа в рядку на протилежний. Наприклад, якщо рядок «JavaScript», то на виході повинно бути «jAVAsCRIPT».
// console.log(changeCase('qweRTY')); // QWErty
// console.log(changeCase('mAnGo')); // MaNgO
// console.log(changeCase('AjAx')); // aJaX




// // Знайдіть суму елементів масиву з використанням колбек-функції
// const arr = [1, 2, 3, 4, 5];

// function sumArray(arr, callback) {
//    let sum = 0;

//     for(const itm of arr){
//         sum += itm;

//     }
//     callback(sum)

// }

// function cb(res){
//     console.log(res);
    
// }

// sumArray(arr, cb);

// const restaurant = {
//     name:"la pausa",
//     cuisine:"italian",
//     address:"wien 1488",
//     rating:67,
    
//     changeinfo(newAddress, newRating) {
//         this.address = newAddress
//         this.rating = newRating
//     }


// };

//     restaurant.changeinfo("misto kiev center", 69)

// console.log(restaurant);

// Написати функція яка буде отримувати масив та ім’я друга якого потрібно знайти 

const friends = [
{ name: 'Mango', online: false },
{ name: 'Kiwi', online: true },
{ name: 'Poly', online: false },
{ name: 'Ajax', online: false },
];

function findFriendByName(arr, name) {
    
    for(const fr of arr){
        // console.log(arr);
        

        if(name === fr.name){
            return fr
        }
    // console.log(fr);
    }
    return "не ну не знайдено"
}

console.log(findFriendByName(friends, 'Poly'));
console.log(findFriendByName(friends, 'Chelsy'));


// Об’єкт car
// const car = {
// make: 'Toyota',
// model: 'Camry',
// year: 2020,
// features: ['power windows', 'rear camera', 'navigation'],
// safety: {
// airbags: true,
// antilock_brakes: true,
// stability_control: true
// }
// }

// const {safety: {airbags, antilock_brakes, stability_control}} = car;

// console.log(airbags, antilock_brakes, stability_control);



const movie = {
title: 'The Shawshank Redemption',
director: {
name: 'Frank Darabont',
nationality: 'American'
},
actors: ['Tim Robbins', 'Morgan Freeman'],
release_year: 1994,
ratings: {
imdb: 9.3,
rotten_tomatoes: 90
}
}

const {title, director: {name, nationality}, actors: [Tim, Morgan], release_year, ratings: {imdb, rotten_tomatoes}} = movie;

console.log(title, name, nationality, Tim, Morgan, release_year, imdb, rotten_tomatoes);



// Напишіть функцію, яка отримує масив об'єктів з інформацією про товари (назва, ціна, кількість) та використовує деструктуризацію для обчислення загальної вартості товарів.






const items = [
{ name: 'Футболка', price: 250, quantity: 2 },
{ name: 'Джинси', price: 800, quantity: 1 },
{ name: 'Кросівки', price: 1200, quantity: 1 }
];

function calculateTotalCost(items) {
    // console.log(items);
    let total = 0;

    for(const {price, quantity} of items){
        // console.log(price, quantity);
        total += price * quantity;
        
        
    }
    return `загальна вартість товарів ${total}`
}



console.log(calculateTotalCost(items)); // 250 * 2 + 800 * 1 + 1200 * 1 = 2500

// concept 14

// 2. Напишіть функцію, яка отримує масив об'єктів і повертає масив імен з тих об'єктів, які мають вік більше 18 років.
const people = [
  { name: 'John', age: 32, occupation: 'programmer' },
  { name: 'Jane', age: 26, occupation: 'teacher' },
  { name: 'Mike', age: 42, occupation: 'engineer' },
  { name: 'Emily', age: 17, occupation: 'designer' }
];

function agechek(array){
    // console.log(array);
    
    const arr = array.filter(({age})=>age > 18).map(({name}) => name)
    return arr
}

console.log(agechek(people));
