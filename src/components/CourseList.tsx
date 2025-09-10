import { useCourseStore } from "../store/courseStore";

export default function CourseList() {
    const courses = useCourseStore((s) => s.courses);
    const dropCourse = useCourseStore((s) => s.dropCourse);

    if (courses.length === 0) return <p className="text-gray-500">ยังไม่มีรายวิชา</p>;

    return (
        <div className="p-4 border rounded mb-4">
            <h2 className="font-bold mb-2">รายวิชาที่ลงทะเบียน</h2>
            <ul>
                {courses.map((c) => (
                    <li key={c.id} className="flex justify-between">
                        <span>
                            {c.code} {c.nameTH} ({c.credit} หน่วยกิต) – เกรด: {c.grade}
                        </span>
                        <button
                            onClick={() => dropCourse(c.id)}
                            className="text-red-500 underline"
                        >
                            ถอน
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
