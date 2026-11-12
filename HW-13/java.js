// zadacha 1

const olduserinfo = {
    mood: "mad",
    hobby: "splicing",
    premium: true,

    
}

const {mood, hobby, premium} = olduserinfo;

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

const {object1, object2, object3} = object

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

const {vanya, ebengrad, gradusnik} = employees;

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
    vanyaa: 2200,
    ebengradd: 8700,
    gradusnikk: 6700
}

const {vanyaa, ebengradd, gradusnikk} = salary;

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

console.log(calculateTotalPrice(products, "mango"));  
console.log(calculateTotalPrice(products, "potato")); 
console.log(calculateTotalPrice(products, "apple"));


//zadacha 2 ia


const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};


const account = {
  balance: 0,

  transactions: [],

  
  createTransaction(amount, type) {
    return {
      id: this.transactions.length + 1,
      type,
      amount,
    };
  },

 
  deposit(amount) {
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);

    this.balance += amount;
    this.transactions.push(transaction);
  },


  withdraw(amount) {
    if (amount > this.balance) {
      console.log('Зняття такої суми неможливо, недостатньо коштів.');
      return;
    }

    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);

    this.balance -= amount;
    this.transactions.push(transaction);
  },

 
  getBalance() {
    return this.balance;
  },

  
  getTransactionDetails(id) {
    for (const transaction of this.transactions) {
      if (transaction.id === id) {
        return transaction;
      }
    }

    return null;
  },


  getTransactionTotal(type) {
    let total = 0;

    for (const transaction of this.transactions) {
      if (transaction.type === type) {
        total += transaction.amount;
      }
    }

    return total;
  },
};

account.deposit(1000);
account.deposit(500);
account.withdraw(300);
account.withdraw(5000); 

console.log(account.getBalance()); 
console.log(account.getTransactionDetails(2));
console.log(account.getTransactionTotal(Transaction.DEPOSIT)); 
console.log(account.getTransactionTotal(Transaction.WITHDRAW));