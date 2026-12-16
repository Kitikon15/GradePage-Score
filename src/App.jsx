import "./App.css"
import GradeHeader from "./components/GradeHeader"
import CourseList from "./components/CourseList"
import StudentNav from "./components/StudentNav"

const App = () => {
  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
      <StudentNav/>
      <GradeHeader/>
      <CourseList/>
    </div>
  )
}

export default App