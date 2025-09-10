import { useCourseStore } from "../store/courseStore";

export default function CourseDrop() {
    const dropped = useCourseStore((s) => s.dropped);

    if (dropped.length === 0) return null;

    return (
        <div className="p-4 border rounded mb-4 bg-red-50">
            <h2 className="font-bold mb-2">❌ รายวิชาที่ถอน</h2>
            <ul>
                {dropped.map((c) => (
                    <li key={c.id}>
                        {c.code} {c.nameTH} ({c.credit} หน่วยกิต)
                    </li>
                ))}
            </ul>
        </div>
    );
}
