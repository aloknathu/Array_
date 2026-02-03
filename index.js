const students = [
        { name: "Amit", score: 78 },
        { name: "Neha", score: 92 },
        { name: "Rahul", score: 65 },
        { name: "Priya", score: 34 },
        { name: "Karan", score: 88 }
    ];


    console.log("All Student Names:");
    students.forEach(student => console.log(student.name));

    const above60 = students
        .filter(student => student.score > 60)
        .map(student => student.name);

    console.log("\nStudents scoring more than 60:");
    console.log(above60);


    const totalScore = students.reduce((sum, student) => sum + student.score, 0);
    console.log("\nTotal Score of all students:", totalScore);


    const allPassed = students.every(student => student.score > 35);
    console.log("\nDid all students pass?", allPassed);

    
    const anyAbove90 = students.some(student => student.score > 90);
    console.log("\nIs there any student scoring above 90?", anyAbove90);

    
    const sortedStudents = [...students].sort((a, b) => b.score - a.score);

    console.log("\nStudents sorted by score (High to Low):");
    sortedStudents.forEach(student => {
        console.log(`${student.name} - ${student.score}`);
    });