import { useState } from "react";
import { useCourseStore } from "../store/courseStore";

export default function CourseForm() {
    const addCourse = useCourseStore((s) => s.addCourse);
    const [form, setForm] = useState({
        code: "",
        nameTH: "",
        nameEN: "",
        credit: 3,
        teacher: "",
        grade: "A",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addCourse({ id: Date.now(), ...form });
        setForm({
            code: "",
            nameTH: "",
            nameEN: "",
            credit: 3,
            teacher: "",
            grade: "A",
        });
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 border rounded mb-4 space-y-2">
            <h2 className="font-bold">เพิ่มรายวิชา</h2>
            <input
                className="border p-1 w-full"
                placeholder="รหัสวิชา"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
            />
            <input
                className="border p-1 w-full"
                placeholder="ชื่อวิชา (ไทย)"
                value={form.nameTH}
                onChange={(e) => setForm({ ...form, nameTH: e.target.value })}
            />
            <input
                className="border p-1 w-full"
                placeholder="ชื่อวิชา (อังกฤษ)"
                value={form.nameEN}
                onChange={(e) => setForm({ ...form, nameEN: e.target.value })}
            />
            <input
                className="border p-1 w-full"
                type="number"
                placeholder="หน่วยกิต"
                value={form.credit}
                onChange={(e) =>
                    setForm({ ...form, credit: parseInt(e.target.value) || 0 })
                }
            />
            <input
                className="border p-1 w-full"
                placeholder="อาจารย์ผู้สอน"
                value={form.teacher}
                onChange={(e) => setForm({ ...form, teacher: e.target.value })}
            />
            <select
                className="border p-1 w-full"
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
            >
                <option>A</option>
                <option>B</option>
                <option>C</option>
                <option>D</option>
                <option>F</option>
            </select>
            <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">
                เพิ่ม
            </button>
        </form>
    );
}
