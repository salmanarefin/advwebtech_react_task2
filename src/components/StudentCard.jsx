import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

function StudentCard({ student }) {
    const colors = ["blue", "green", "purple"];

    return (
        <div>
            <img src={student.avatar} width="80" />

            <h3>{student.name}</h3>
            <p>ID: {student.id}</p>
            <p>{student.major}</p>

            <StatBadge label="GPA" value={student.gpa} />

            <div>
                {student.courses.map((course, index) => (
                    <CourseTag
                        key={index}
                        courseName={course}
                        color={colors[index % colors.length]}
                    />
                ))}
            </div>
        </div>
    );
}

StudentCard.propTypes = {
    student: PropTypes.object.isRequired,
};

export default StudentCard;