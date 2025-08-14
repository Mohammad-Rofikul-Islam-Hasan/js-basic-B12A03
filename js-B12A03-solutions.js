/** Problem -01 ( Divide the Asset ) */
var area = 800;

var divideArea = area / 2;

console.log(divideArea);

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;

if (money >= 25000) {
  console.log("Laptop");
} else if (money >= 10000) {
  console.log("Cycle");
} else {
  console.log("Chocolate");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;

for (var number = 1; number <= lastDay; number++) {
  if (number % 3 === 0) {
    console.log(number, " - ", "medicine");
  } else {
    console.log(number, " - ", "rest");
  }
}

/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";

if (
  fileName[0] === "#" ||
  fileName.includes(".pdf") ||
  fileName.includes(".docx")
) {
  console.log("Store");
} else {
  console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };

var mail = student.name + student.roll + "." + student.department + "@ph.ac.bd";

console.log(mail);

/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;

var currentSalary = startingSalary;

for (var i = 1; i <= experience; i++) {
  var increment = (currentSalary * 5) / 100;
  currentSalary = currentSalary + increment;
}

currentSalary = parseFloat(currentSalary.toFixed(2));

console.log(currentSalary);
