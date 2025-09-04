document.getElementById("marksForm").addEventListener("submit", function(event) {

    event.preventDefault(); // prevent form refresh

    // Subject marks data (max marks for each subject)
    const subjects = {
        Maths: 100,
        Physics: 100,
        Biology: 100,
        ComputerScience: 100
    };

    // Taking marks input in format: Maths:80, Physics:90, Biology:85, ComputerScience:95
    let marksInput = document.getElementById("marksInput").value;
    let marksArray = marksInput.split(",");
    let studentMarks = {}; // store subject: marks
    let totalMarks = 0;
    let maxTotal = 0;

    for (let i = 0; i < marksArray.length; i++) {
        let [subject, mark] = marksArray[i].split(":"); // split into subject and marks
        subject = subject.trim();
        mark = parseFloat(mark);

        if (subjects[subject] !== undefined && !isNaN(mark) && mark >= 0 && mark <= subjects[subject]) {
            studentMarks[subject] = mark;
            totalMarks += mark;
            maxTotal += subjects[subject];
        } else {
            console.log(`Invalid entry for ${subject}`);
        }
    }

    // Calculate percentage
    let percentage = (totalMarks / maxTotal) * 100;

    // Create result object
    const reportCard = {
        marksObtained: studentMarks,
        totalMarks: totalMarks,
        percentage: percentage.toFixed(2) + "%",
        grade: (percentage >= 90) ? "A+" :
               (percentage >= 80) ? "A" :
               (percentage >= 70) ? "B" :
               (percentage >= 60) ? "C" :
               (percentage >= 50) ? "D" : "F"
    };

    console.log(JSON.stringify(reportCard, null, 2));
});
