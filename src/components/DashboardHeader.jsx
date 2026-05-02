import PropTypes from "prop-types";

function DashboardHeader({ totalStudents }) {
    return (
        <div>
            <h1>Student Dashboard</h1>
            <h3>Total Students: {totalStudents}</h3>
        </div>
    );
}

DashboardHeader.propTypes = {
    totalStudents: PropTypes.number.isRequired,
};

export default DashboardHeader;