// Object.keys() use karke sirf sari properties ke naam print karo.

const a = {
  name: "Ali",
  age: 20,
  city: "Okara",
  department: "BSCS",
};
console.log(Object.keys(a));

// Object ki sari keys ko loop ke through display karo.

const b = {
  title: "Laptop",
  price: 80000,
  brand: "Dell",
  category: "Electronics",
};
let ba = Object.keys(b);
for (const key of ba) {
  console.log(key);
}

// Object.values() use karke sari values print karo.

const c = {
  name: "Ahmed",
  salary: 50000,
  experience: 2,
  city: "Lahore",
};
console.log(Object.values(c));

// Sirf object ki values ko display karo.

const d = {
  name: "Blood Strike",
  players: 1000,
  rating: 4.5,
};
console.log(Object.values(d));

// Ek user object banao:
// {
//  username:"murtaza",
//  email:"test@gmail.com",
//  age:20
// }
// Object.entries() use karke output is tarah show karo:
// username : murtaza
// email : test@gmail.com
// age : 20

const user = {
  username: "murtaza",
  email: "test@gmail.com",
  age: 20,
};
console.log(Object.entries(user));

//Ek mobile object banao aur uski sari key-value pairs ko loop se print karo.

const mobile = {
  name: "Oppo",
  model: "Oppo F9",
  memory: "64GB",
};
console.log(Object.entries(mobile));
// Do objects banao: Dono objects ko merge karke ek new object banao.

let personalInfo = {
  name: "Ali",
  age: 20,
};

let education = {
  degree: "BSCS",
  semester: 2,
};
console.log(Object.assign(personalInfo, education));

// Ek user ka basic object aur address object banao.
// Dono ko merge karo:

let users = {
  name: "Murtaza",
};
let address = {
  addres: "Pattoki",
};
console.log(Object.assign(users, address));

//Ek student object banao:
// {
//     name: "Muhammad Murtaza",
//     age: 20,
//     department: "BSCS"
// }
// Task:
// Ek getter banao jo student ka full introduction return kare.

let geta = {
  name: "Muhammad Murtaza",
  age: 20,
  department: "BSCS",

  get myname() {
    return this.name;
  },
  get myage() {
    return this.age;
  },
};

console.log(`My name is ${geta.myname} and i'm ${geta.myage} years old`);

// Ek car object banao:
// Properties:
// brand
// model
// year
// Task:
// Getter banao jo car ki complete information return kare.

let car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2025,
  get mybrand() {
    return this.brand;
  },
  get mymodel() {
    return this.model;
  },
  get caryear() {
    return this.year;
  },
};
console.log(`My car is ${car.mybrand} ${car.mymodel} ${car.caryear}`);

// Ek user object banao:
// {
//     username:"Murtaza",
//     password:"12345"
// }
// Task:
// Setter banao jo username change kar sake.

let login = {
  username: "Ali",
  password: 1234,
  set usernam(value) {
    return (this.username = value);
  },
};
login.usernam = "Murtaza";
if (login.username === "Murtaza" && login.password === 1234) {
  console.log("User matched");
} else {
  console.log("User is invalid");
}

// Ek bank account object banao:
// Properties:
// owner
// balance
// Task:
// Setter banao jo balance update kare.
// Agar balance negative ho to update na kare.

let bank = {
  owner: "Ali",
  balance: 2000,
  set newbalance(value) {
    return (this.balance = value);
  },
};
let addbal = (bank.newbalance = 5000);
if (addbal > 0) {
  console.log(`Balance added successfully ${bank.balance}`);
} else {
  console.log("invalid balance");
}

// Ek student object banao:
// {
//     firstName:"",
//     lastName:""
// }
// Tasks:
// Setter se first name set karo.
// Setter se last name set karo.
// Getter se full name return karo.

let student2 = {
  firstName: "",
  lastName: "",
  set first(value) {
    return (this.firstName = value);
  },
  set last(value) {
    return (this.lastName = value);
  },
  get fullname() {
    return this.firstName + " " + this.lastName;
  },
};
student2.first = "Muhammad";
student2.last = "Murtaza";
console.log(student2.fullname);

// Ek product object banao:
// {
//     name:"Laptop",
//     price:80000
// }
// Tasks:
// Getter banao jo product details return kare.
// Setter banao jo price change kare.
// Price 0 se kam nahi honi chahiye.

let product = {
  name: "laptop",
  prize: 80000,
  get detail() {
    return this.name + " " + this.prize;
  },
  set pname(value) {
    return (this.name = value);
  },
  set pprize(value) {
    return (this.prize = value);
  },
};
product.pname = "HP";
product.pprize = 30000;
console.log(product.detail);

// Student naam ki class banao.
// Properties:
// name
// age
// rollNo
// Constructor se values set karo.
// Ek method showInfo() banao jo student ki details print kare.
// 3 student objects banao.

function submit() {
  class student {
    constructor(name, age, rollno) {
      this.name = name;
      this.age = age;
      this.rollno = rollno;
    }
    showinfo() {
      document.getElementById("dis1").innerText =
        this.name + " " + this.age + " " + this.rollno;
      // document.getElementById("dis1").innerText = this.age;
      // document.getElementById("dis1").innerText = this.rollno;
    }
  }
  let nam = document.getElementById("text").value;
  let ag = document.getElementById("age").value;
  let roll = document.getElementById("rollno").value;
  let s1 = new student(nam, ag, roll);

  s1.showinfo();
}
