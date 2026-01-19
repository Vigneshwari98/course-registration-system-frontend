function showCourse() {
    fetch("http://localhost:8080/course")
        .then((response) => response.json())
        .then((courses) => {
            const dataTable = document.getElementById("coursetable");
            courses.forEach((course) => {
                var row = `
                    <tr>
                        <td>${course.courseId}</td>
                        <td>${course.courseName}</td>
                        <td>${course.trainer}</td>
                        <td>${course.durationInWeeks}</td>
                    </tr>
                `;

                dataTable.innerHTML += row;
            });
        });
}
