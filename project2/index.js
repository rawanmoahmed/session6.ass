const addStudent = require("./modules/addStudent");
const listStudents = require("./modules/listStudents");
const filterPassed = require("./modules/filterPassed");

addStudent("Ali", [80, 70, 90]);
addStudent("Sara", [40, 50, 55]);
addStudent("Omar", [60, 75, 70]);

listStudents();

filterPassed();