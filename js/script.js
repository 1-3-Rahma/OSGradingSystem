document.getElementById('gradeForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Get the student ID entered by the user
    let studentID = document.getElementById('studentID').value.trim();

    // Midterm (mid), Quiz 1 (q1) and Quiz 2 (q2) grades, plus bonus points (b1, b2), for Rahma's students only.
    // A grade is a number, or "absent" / "excuse" / "cheating", or null if nothing was recorded.
    const grades = {
        "122400013": { mid: 10, q1: 6, q2: 0, b1: 0, b2: 0 },
        "122500001": { mid: 18, q1: 5, q2: 10, b1: 0, b2: 5 },
        "122500003": { mid: 18, q1: 3, q2: 8, b1: 0, b2: 0 },
        "122500008": { mid: 15, q1: 6.5, q2: 6, b1: 0, b2: 0 },
        "122500009": { mid: 7, q1: 10, q2: 9, b1: 5, b2: 0 },
        "122500018": { mid: 18, q1: 7.5, q2: 6, b1: 0, b2: 0 },
        "192000225": { mid: 13, q1: 6, q2: 9, b1: 0, b2: 0 },
        "192200284": { mid: 13, q1: "absent", q2: 7.5, b1: 0, b2: 0 },
        "192200308": { mid: 9, q1: 3, q2: 7, b1: 0, b2: 0 },
        "192200311": { mid: 11, q1: 2.5, q2: 0, b1: 0, b2: 0 },
        "192300002": { mid: 16, q1: 10, q2: 2.5, b1: 5, b2: 0 },
        "192300012": { mid: 11, q1: 4.5, q2: 1, b1: 0, b2: 0 },
        "192300020": { mid: 8, q1: 5.5, q2: 3.5, b1: 0, b2: 0 },
        "192300050": { mid: 16, q1: 4, q2: null, b1: 0, b2: 0 },
        "192400008": { mid: 16, q1: 4, q2: 3, b1: 0, b2: 0 },
        "192400016": { mid: 9, q1: 3, q2: 4.5, b1: 0, b2: 0 },
        "192400017": { mid: 17, q1: 6.5, q2: null, b1: 0, b2: 0 },
        "192400028": { mid: 6, q1: 3.5, q2: 10, b1: 0, b2: 5 },
        "192400050": { mid: 18, q1: 8.5, q2: 9, b1: 0, b2: 0 },
        "192400060": { mid: 17, q1: 4, q2: 5, b1: 0, b2: 0 },
        "192400093": { mid: 15, q1: 3.5, q2: "absent", b1: 0, b2: 0 },
        "192400631": { mid: 17, q1: "absent", q2: 6, b1: 0, b2: 0 },
        "192500183": { mid: 13, q1: 5.5, q2: 9.5, b1: 0, b2: 0 },
        "192500780": { mid: 8, q1: "absent", q2: "absent", b1: 0, b2: 0 },
        "192200072": { mid: 3, q1: "absent", q2: "absent", b1: 0, b2: 0 },
        "192300499": { mid: 16, q1: 4.5, q2: "absent", b1: 0, b2: 0 },
        "192400065": { mid: 11, q1: 2, q2: 2.5, b1: 0, b2: 0 },
        "192400071": { mid: 11, q1: 4, q2: 0.5, b1: 0, b2: 0 },
        "192400084": { mid: 10, q1: 2.5, q2: 2, b1: 0, b2: 0 },
        "192400086": { mid: 8, q1: 4.5, q2: 0, b1: 0, b2: 0 },
        "192400097": { mid: 14, q1: 8, q2: 2.5, b1: 0, b2: 0 },
        "192400123": { mid: 10, q1: 1, q2: 2.5, b1: 0, b2: 0 },
        "192400130": { mid: 9, q1: 5, q2: 7.5, b1: 0, b2: 0 },
        "192400139": { mid: 16, q1: 4, q2: 3.5, b1: 0, b2: 0 },
        "192400143": { mid: 9, q1: 4.5, q2: "excuse", b1: 0, b2: 0 },
        "192400172": { mid: 9, q1: 3, q2: 2.5, b1: 0, b2: 0 },
        "192400390": { mid: 9, q1: 5.5, q2: 5, b1: 0, b2: 0 },
        "192400391": { mid: 9, q1: 6, q2: 1, b1: 0, b2: 0 },
        "192400420": { mid: 12, q1: 2, q2: 2.5, b1: 0, b2: 0 },
        "192400432": { mid: 14, q1: 4.5, q2: 9, b1: 0, b2: 0 },
        "192400464": { mid: 15, q1: 4, q2: 0, b1: 0, b2: 0 },
        "192400467": { mid: 15, q1: 5, q2: "excuse", b1: 0, b2: 0 },
        "192400469": { mid: 7, q1: "absent", q2: "absent", b1: 0, b2: 0 },
        "192400509": { mid: 13, q1: 3.5, q2: 3, b1: 0, b2: 0 },
        "192400527": { mid: 19, q1: 8, q2: 10, b1: 0, b2: 5 },
        "192400548": { mid: 14, q1: 6, q2: 8, b1: 0, b2: 0 },
        "192400584": { mid: 19, q1: 4.5, q2: 3, b1: 0, b2: 0 },
        "192400588": { mid: 2, q1: 0, q2: "absent", b1: 0, b2: 0 },
        "192400594": { mid: 11, q1: 6.5, q2: 5.5, b1: 0, b2: 0 },
        "192400595": { mid: 11, q1: 6.5, q2: 8.5, b1: 0, b2: 0 },
        "191900066": { mid: 12, q1: "absent", q2: "absent", b1: 0, b2: 0 },
        "192300352": { mid: 7, q1: "absent", q2: "excuse", b1: 0, b2: 0 },
        "192400142": { mid: 16, q1: 4.5, q2: 8, b1: 0, b2: 0 },
        "192400234": { mid: 16, q1: 5, q2: 9, b1: 0, b2: 0 },
        "192400246": { mid: 19, q1: 8.5, q2: 9, b1: 0, b2: 0 },
        "192400248": { mid: 18, q1: 7.5, q2: 7, b1: 0, b2: 0 },
        "192400249": { mid: 20, q1: 8, q2: 9, b1: 0, b2: 5 },
        "192400256": { mid: 14, q1: 3.5, q2: 8, b1: 0, b2: 0 },
        "192400260": { mid: 19, q1: 9, q2: 10, b1: 5, b2: 5 },
        "192400262": { mid: 18, q1: 7, q2: 5.5, b1: 0, b2: 0 },
        "192400263": { mid: 19, q1: 10, q2: 8, b1: 5, b2: 0 },
        "192400265": { mid: 19, q1: 10, q2: 7, b1: 5, b2: 0 },
        "192400268": { mid: 18, q1: 6, q2: 6, b1: 0, b2: 0 },
        "192400269": { mid: 18, q1: 7, q2: 6.5, b1: 0, b2: 0 },
        "192400270": { mid: 15, q1: 8, q2: 4, b1: 0, b2: 0 },
        "192400273": { mid: 16, q1: 4.5, q2: 5, b1: 0, b2: 0 },
        "192400275": { mid: 20, q1: 9, q2: 8, b1: 5, b2: 0 },
        "192400276": { mid: 19, q1: 5, q2: "absent", b1: 0, b2: 0 },
        "192400277": { mid: 16, q1: 8.5, q2: 7, b1: 0, b2: 0 },
        "192400284": { mid: 10, q1: 4.5, q2: 6.5, b1: 0, b2: 0 },
        "192400285": { mid: 19, q1: 10, q2: 8.5, b1: 5, b2: 0 },
        "192400288": { mid: 13, q1: 9, q2: 10, b1: 5, b2: 0 },
        "192400296": { mid: 15, q1: 7, q2: 10, b1: 0, b2: 5 },
        "192400298": { mid: 18, q1: 8, q2: 8, b1: 0, b2: 0 },
        "192400300": { mid: 19, q1: 10, q2: 9, b1: 5, b2: 0 },
        "192400302": { mid: 15, q1: 3.5, q2: 6.5, b1: 0, b2: 0 },
        "192400305": { mid: 19, q1: 8, q2: 8.5, b1: 0, b2: 0 },
        "192400306": { mid: 12, q1: 7.5, q2: 9, b1: 0, b2: 0 },
        "192400307": { mid: 17, q1: 8, q2: 8, b1: 0, b2: 0 },
        "192400312": { mid: 12, q1: 6.5, q2: 7, b1: 0, b2: 0 },
        "192400315": { mid: 18, q1: 3, q2: 4.5, b1: 0, b2: 0 },
        "192400316": { mid: 18, q1: 6.5, q2: 6, b1: 0, b2: 0 },
        "192400320": { mid: 19, q1: 9, q2: "absent", b1: 5, b2: 0 },
        "192400321": { mid: 15, q1: 2.5, q2: 6, b1: 0, b2: 0 },
        "192400322": { mid: 17, q1: 7.5, q2: 7, b1: 0, b2: 0 },
        "192400365": { mid: 17, q1: 7.5, q2: 6.5, b1: 0, b2: 0 },
        "192400368": { mid: 19, q1: 6, q2: 8, b1: 0, b2: 0 }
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
        gradeList += '<li>Midterm Grade : ' + describe(g.mid) + '</li>';
        let hasBonus = false;

        quizzes.forEach(function(q) {
            let line = q.name + ' Grade : ' + describe(q.grade);
            if (q.bonus) {
                line += ' + ' + q.bonus + ' bonus points';
                hasBonus = true;
            }
            gradeList += '<li>' + line + '</li>';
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
