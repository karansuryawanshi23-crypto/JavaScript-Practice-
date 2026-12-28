function multiplyNy5(num) {
  return num * 5;
}

console.log(multiplyNy5(5));
console.log(multiplyNy5.prototype);

function createUser(username, score) {
  this.username = username;
  this.score = score;
}

let student = {
  name: "KARAN",
  age: 21,
  Experince: "FRESHER",
  Company_name: "Google",
  job_Designation: "SDE",
};
console.log(student);
student.Experince;
student.name = "KARAN SURYAWANSHI";
console.log(student.name);
student.gender = "MALE";
console.log(student.gender);
console.log(student);

// objects of objects

const ClassInfo = {
  karan: {
    grade: "A+",
    city: "Delhi",
  },
  Vaibhav: {
    grade: "B+",
    city: "pune",
  },
  shreya: {
    grade: "O",
    city: "pune",
  },
};

console.log(ClassInfo.shreya);

// array of objects

const ClassInfoArray = [
  {
    name: "KARAN",
    grade: "A+",
    city: "Delhi",
  },
  {
    name: "SHREYA",
    grade: "B+",
    city: "pune",
  },
  {
    name: "Piyusha",
    grade: "C+",
    city: "pune",
  },
];

console.log(ClassInfoArray[1].name);

// MAth Object

console.log(Math.max(10, 100));
