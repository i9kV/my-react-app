
import CourseForm from "./CourseForm";
import CourseList from "./CourseList";
import CourseDrop from "./CourseDrop";
import { useCourseStore } from "../store/courseStore";

export default function App() {
    const gpa = useCourseStore((s) => s.gpa());

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-md bg-white shadow-md rounded-2xl p-6 space-y-4">

                <CourseForm />
                <CourseList />
                <CourseDrop />
                <div className="p-4 border rounded">
                    <h2 className="font-bold">GPA รวม</h2>
                    <p className="text-xl">{gpa.toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
}
