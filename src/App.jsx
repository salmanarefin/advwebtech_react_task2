import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import { students } from "./data/students";

function App() {
  return (
    <div>
      <DashboardHeader totalStudents={students.length} />

      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}

export default App;