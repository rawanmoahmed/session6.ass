const students = require("../data/students");
const calculateAverage = require("./calculateAverage");

function filterPassed() {

    const passed = students.filter(student =>
        calculateAverage(student.grades) >= 60
    );

    console.log("Passed Students:");

    passed.forEach(student => {
        console.log(student.name);
    });
}

module.exports = filterPassed;