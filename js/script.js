document.getElementById('gradeForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Get the student ID entered by the user
    let studentID = document.getElementById('studentID').value.trim();

    // Quiz 1 (q1) and Quiz 2 (q2) grades, plus bonus points (b1, b2), for Rahma's students only.
    // A grade is a number, or "absent" / "excuse" / "cheating", or null if nothing was recorded.
    const grades = {
        "122400013": { q1: 6, q2: 0, b1: 0, b2: 0 },
        "122500001": { q1: 5, q2: 10, b1: 0, b2: 5 },
        "122500003": { q1: 3, q2: 8, b1: 0, b2: 0 },
        "122500008": { q1: 6.5, q2: 6, b1: 0, b2: 0 },
        "122500009": { q1: 10, q2: 9, b1: 5, b2: 0 },
        "122500018": { q1: 7.5, q2: 6, b1: 0, b2: 0 },
        "192000225": { q1: 6, q2: 9, b1: 0, b2: 0 },
        "192200284": { q1: "absent", q2: 7.5, b1: 0, b2: 0 },
        "192200308": { q1: 3, q2: 7, b1: 0, b2: 0 },
        "192200311": { q1: 2.5, q2: 0, b1: 0, b2: 0 },
        "192300002": { q1: 10, q2: 2.5, b1: 5, b2: 0 },
        "192300012": { q1: 4.5, q2: 1, b1: 0, b2: 0 },
        "192300020": { q1: 5.5, q2: 3.5, b1: 0, b2: 0 },
        "192300050": { q1: 4, q2: null, b1: 0, b2: 0 },
        "192400008": { q1: 4, q2: 3, b1: 0, b2: 0 },
        "192400016": { q1: 3, q2: 4.5, b1: 0, b2: 0 },
        "192400017": { q1: 6.5, q2: null, b1: 0, b2: 0 },
        "192400028": { q1: 3.5, q2: 10, b1: 0, b2: 5 },
        "192400050": { q1: 8.5, q2: 9, b1: 0, b2: 0 },
        "192400060": { q1: 4, q2: 5, b1: 0, b2: 0 },
        "192400093": { q1: 3.5, q2: "absent", b1: 0, b2: 0 },
        "192400631": { q1: "absent", q2: 6, b1: 0, b2: 0 },
        "192500183": { q1: 5.5, q2: 9.5, b1: 0, b2: 0 },
        "192500780": { q1: "absent", q2: "absent", b1: 0, b2: 0 },
        "192200072": { q1: "absent", q2: "absent", b1: 0, b2: 0 },
        "192300499": { q1: 4.5, q2: "absent", b1: 0, b2: 0 },
        "192400065": { q1: 2, q2: 2.5, b1: 0, b2: 0 },
        "192400071": { q1: 4, q2: 0.5, b1: 0, b2: 0 },
        "192400084": { q1: 2.5, q2: 2, b1: 0, b2: 0 },
        "192400086": { q1: 4.5, q2: 0, b1: 0, b2: 0 },
        "192400097": { q1: 8, q2: 2.5, b1: 0, b2: 0 },
        "192400123": { q1: 1, q2: 2.5, b1: 0, b2: 0 },
        "192400130": { q1: 5, q2: 7.5, b1: 0, b2: 0 },
        "192400139": { q1: 4, q2: 3.5, b1: 0, b2: 0 },
        "192400143": { q1: 4.5, q2: "excuse", b1: 0, b2: 0 },
        "192400172": { q1: 3, q2: 2.5, b1: 0, b2: 0 },
        "192400390": { q1: 5.5, q2: 5, b1: 0, b2: 0 },
        "192400391": { q1: 6, q2: 1, b1: 0, b2: 0 },
        "192400420": { q1: 2, q2: 2.5, b1: 0, b2: 0 },
        "192400432": { q1: 4.5, q2: 9, b1: 0, b2: 0 },
        "192400464": { q1: 4, q2: 0, b1: 0, b2: 0 },
        "192400467": { q1: 5, q2: "excuse", b1: 0, b2: 0 },
        "192400469": { q1: "absent", q2: "absent", b1: 0, b2: 0 },
        "192400509": { q1: 3.5, q2: 3, b1: 0, b2: 0 },
        "192400527": { q1: 8, q2: 10, b1: 0, b2: 5 },
        "192400548": { q1: 6, q2: 8, b1: 0, b2: 0 },
        "192400584": { q1: 4.5, q2: 3, b1: 0, b2: 0 },
        "192400588": { q1: 0, q2: "absent", b1: 0, b2: 0 },
        "192400594": { q1: 6.5, q2: 5.5, b1: 0, b2: 0 },
        "192400595": { q1: 6.5, q2: 8.5, b1: 0, b2: 0 },
        "191900066": { q1: "absent", q2: "absent", b1: 0, b2: 0 },
        "192300352": { q1: "absent", q2: "excuse", b1: 0, b2: 0 },
        "192400142": { q1: 4.5, q2: 8, b1: 0, b2: 0 },
        "192400234": { q1: 5, q2: 9, b1: 0, b2: 0 },
        "192400246": { q1: 8.5, q2: 9, b1: 0, b2: 0 },
        "192400248": { q1: 7.5, q2: 7, b1: 0, b2: 0 },
        "192400249": { q1: 8, q2: 9, b1: 0, b2: 5 },
        "192400256": { q1: 3.5, q2: 8, b1: 0, b2: 0 },
        "192400260": { q1: 9, q2: 10, b1: 5, b2: 5 },
        "192400262": { q1: 7, q2: 5.5, b1: 0, b2: 0 },
        "192400263": { q1: 10, q2: 8, b1: 5, b2: 0 },
        "192400265": { q1: 10, q2: 7, b1: 5, b2: 0 },
        "192400268": { q1: 6, q2: 6, b1: 0, b2: 0 },
        "192400269": { q1: 7, q2: 6.5, b1: 0, b2: 0 },
        "192400270": { q1: 8, q2: 4, b1: 0, b2: 0 },
        "192400273": { q1: 4.5, q2: 5, b1: 0, b2: 0 },
        "192400275": { q1: 9, q2: 8, b1: 5, b2: 0 },
        "192400276": { q1: 5, q2: "absent", b1: 0, b2: 0 },
        "192400277": { q1: 8.5, q2: 7, b1: 0, b2: 0 },
        "192400284": { q1: 4.5, q2: 6.5, b1: 0, b2: 0 },
        "192400285": { q1: 10, q2: 8.5, b1: 5, b2: 0 },
        "192400288": { q1: 9, q2: 10, b1: 5, b2: 0 },
        "192400296": { q1: 7, q2: 10, b1: 0, b2: 5 },
        "192400298": { q1: 8, q2: 8, b1: 0, b2: 0 },
        "192400300": { q1: 10, q2: 9, b1: 5, b2: 0 },
        "192400302": { q1: 3.5, q2: 6.5, b1: 0, b2: 0 },
        "192400305": { q1: 8, q2: 8.5, b1: 0, b2: 0 },
        "192400306": { q1: 7.5, q2: 9, b1: 0, b2: 0 },
        "192400307": { q1: 8, q2: 8, b1: 0, b2: 0 },
        "192400312": { q1: 6.5, q2: 7, b1: 0, b2: 0 },
        "192400315": { q1: 3, q2: 4.5, b1: 0, b2: 0 },
        "192400316": { q1: 6.5, q2: 6, b1: 0, b2: 0 },
        "192400320": { q1: 9, q2: "absent", b1: 5, b2: 0 },
        "192400321": { q1: 2.5, q2: 6, b1: 0, b2: 0 },
        "192400322": { q1: 7.5, q2: 7, b1: 0, b2: 0 },
        "192400365": { q1: 7.5, q2: 6.5, b1: 0, b2: 0 },
        "192400368": { q1: 6, q2: 8, b1: 0, b2: 0 }
    };

    let gradeDisplay = document.getElementById('gradeDisplay');

    function describe(grade) {
        if (typeof grade === 'number') return grade;
        if (grade === 'absent') return 'Absent';
        if (grade === 'excuse') return 'Excused';
        if (grade === 'cheating') return 'Cheating (0)';
        return 'No grade recorded';
    }

    if (Object.prototype.hasOwnProperty.call(grades, studentID)) {
        let g = grades[studentID];
        let quizzes = [
            { name: 'Quiz 1', grade: g.q1, bonus: g.b1 },
            { name: 'Quiz 2', grade: g.q2, bonus: g.b2 }
        ];

        let gradeList = '<h2>Your Grades : </h2><ul>';
        let hasBonus = false;

        quizzes.forEach(function(q) {
            gradeList += '<li>' + q.name + ' Grade : ' + describe(q.grade) + '</li>';
            if (q.bonus) {
                gradeList += '<li>' + q.name + ' Bonus Points : ' + q.bonus + '</li>';
                hasBonus = true;
            }
        });
        gradeList += '</ul>';

        if (hasBonus) {
            gradeList += '<p>Your paper was really great, so you got bonus points.</p>';
            gradeList += '<p>Thank you!</p>';
        }

        // Same note for everyone
        gradeList += '<p>If you face any problem with your grades, you can come to office C111 ' +
                     'at any time from Saturday to Wednesday, from 8:30 to 4:30.</p>';

        // Always on its own line
        gradeList += "<p>Good luck, Insha'Allah!</p>";
        gradeDisplay.innerHTML = gradeList;

    } else {
        // Display error message if ID is not found
        gradeDisplay.innerHTML = '<p>Student ID not found</p>';
    }
});
