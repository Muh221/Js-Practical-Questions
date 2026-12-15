const students = [
    { name: "Hana", score: 90, track: "Frontend" },
    { name: "Dawit", score: 72, track: "Backend" },
    { name: "Sara", score: 85, track: "Frontend" },
    { name: "Samuel", score: 58, track: "Backend" }
];
// 1. Calculate the grade of a student
const CalculateGrade = (score) => {

    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else {
        return "F";
    }
};
// 2.score above the minimum score we use filter
const filterStudents = (students, minScore) => {
    const result = students.filter((student) => {
        return student.score >= minScore;
    });
    return result;
};
// 3. Calculate the average score of students
const averageScore = (students) => {
    if (students.length === 0) {
        return 0;
    }
    const scores = students.map((student) => {
        return student.score;
    });
    const totalScore = scores.reduce((sum, score) => {
        return sum + score;
    }, 0);
    const average = totalScore / students.length;
    return Number(average.toFixed(2));
};
// 4. Search for a student by name
const searchByName = (students, query) => {
    const result = students.filter((student) => {
        return student.name.includes(query);
    });
    return result;
};
// 5. Get a summary of all students
const getSummary = (students) => {
    if (students.length === 0) {
        return {
            total: 0,
            average: 0,
            highest: 0,
            lowest: 0
        };
    }
    const scores = students.map((student) => {
        return student.score;
    });
    const highestScore = Math.max(...scores);
    const lowestScore = Math.min(...scores);
    return {
        total: students.length,
        average: averageScore(students),
        highest: highestScore,
        lowest: lowestScore
    };
};
// Testing the functions
console.log("Calculate Grade:");
console.log(calculateGrade(85));

console.log("Filter Students:");
console.log(filterStudents(students, 80));

console.log("Average Score:");
console.log(averageScore(students));

console.log("Search Student:");
console.log(searchByName(students, "sam"));

console.log("Student Summary:");
console.log(getSummary(students));
