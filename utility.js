 const students = [
    { name: "Hana", score: 90, track: "Frontend" },
    { name: "Dawit", score: 72, track: "Backend" },
    { name: "Sara", score: 85, track: "Frontend" },
    { name: "Samuel", score: 58, track: "Backend"}
];
// 1. Calculate Grade
 const calculateGrade = (score) => {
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
// 2. Filter Students
const filterStudents = (students, minScore) => {
    return students.filter(s => s.score >= minScore);
};
// 3. Calculate Average Score
const averageScore = (students) => {
    if (students.length === 0) {         // i use === instead of == because in js == comaper only value
                                         // but === compare value and data value ok
        return 0;
    }
    const scores = students.map(s => s.score);
    const total = scores.reduce((sum, n) => sum + n, 0);
    const average = total / students.length;
    return Number(average.toFixed(2));
};
// 4. Search Student By Name
const searchByName = (students, query) => {
    return students.filter(s =>
        s.name.toLowerCase().includes(query.toLowerCase())
    );
};
// 5. Get Student Summary
const getSummary = (students) => {
    if (students.length === 0) {
        return {
            total: 0,
            average: 0,
            highest: 0,
            lowest: 0
        };
    }
    const scores = students.map(s => s.score);
    const highest = Math.max(...scores);
    const lowest = Math.min(...scores);
    return {
        total: students.length,
        average: averageScore(students),
        highest: highest,
        lowest: lowest
    };
};
// Testing all functions
console.log("1. Calculate Grade:");
console.log(calculateGrade(85));

console.log("2. Filter Students:");
console.log(filterStudents(students, 80));

console.log("3. Average Score:");
console.log(averageScore(students));

console.log("4. Search By Name:");
console.log(searchByName(students, "sam"));

console.log("5. Student Summary:");
console.log(getSummary(students));
