import PropTypes from "prop-types";

function CourseTag({ courseName, color }) {
    return (
        <span style={{ backgroundColor: color, padding: "5px", borderRadius: "10px", color: "white" }}>
            {courseName}
        </span>
    );
}

CourseTag.propTypes = {
    courseName: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
};

export default CourseTag;