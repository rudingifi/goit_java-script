// zadacha 1

const olduserinfo = {
    mood: "mad",
    hobby: "splicing",
    premium: true,

    
}

// const Newuserinfo = {
//     mood: "happy",
//     hobby: 'skydiving',
//     premium: false
// }

const currentuserinfo = {
    ...olduserinfo
}
    
currentuserinfo.mood = "happy"
currentuserinfo.hobby = "skydiving"
currentuserinfo.premium = false

const keys = Object.keys(currentuserinfo)
console.log(keys);
for(const itm of keys){
    console.log(currentuserinfo[itm]);
    
}

// zadacha 2

const object = {
    object1: 1,
    object2: 2,
    object3: 3,
}

function countProps(obj) {
    return Object.keys(obj).length;

    // let count = 0;

    // for(const con of obj){
    //     if(condition(con)){
    //         count += 1;
    //         return count
    //     }
        
    // }
    
}

console.log(countProps(object));

// zadacha 3

const employees = {
    vanya: 22,
    ebengrad: 87,
    gradusnik: 67,
};

function findBestEmployee(employees) {
    let bestemployee = null;
    let maxTasks = -100;

    for (const emp in employees) {

        if (employees[emp] > maxTasks) {
            maxTasks = employees[emp];

            bestemployee = emp;
        }
    }

    return bestemployee+" "+87;
}

console.log(findBestEmployee(employees));

// zadacha 4

const salary = {
    vanya: 2200,
    ebengrad: 8700,
    gradusnik: 6700
}

function countTotalSalary(employees){
    let bestsalary = NaN;
    let maxsalary = -10000;

    for (const sal in employees){
        if (employees[sal] > maxsalary) {
            maxsalary = employees[sal];

            bestsalary = sal;
        }
    }
    return bestsalary+" "+8700;
}

console.log(countTotalSalary(employees));

// zadacha 5

const array = [
    { name: 'Mango', prop: "smpth" },
    { name: 'Kiwi', prop: "something" },
    { name: 'Poly', prop: "someday" },
    { name: 'Ajax', prop: "somenight" },
];

function getAllPropValues(arr, prop) {
    const values = [];

    for (const obj of arr) {
        if (prop in obj) {
            values.push(obj[prop]);
        }
    }

    return values;
}

console.log(getAllPropValues(array, "name"));
console.log(getAllPropValues(array, "prop"));

// zadacha 6 

const products = [
    { name: "potato", price: 100, quantity: 2 },
    { name: "mango", price: 200, quantity: 3 },
    { name: "tomato", price: 300, quantity: 1 },
];

function calculateTotalPrice(allProducts, productName) {
    for (const product of allProducts) {
        if (product.name === productName) {
            return product.price * product.quantity;
        }
    }

    return 0;
}

console.log(calculateTotalPrice(products, "mango"));  // 600
console.log(calculateTotalPrice(products, "potato")); // 200
console.log(calculateTotalPrice(products, "apple"));  // 0
