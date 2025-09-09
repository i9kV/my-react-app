import './subject.css'
import { useState } from 'react';

type Subject = {
    name: string;
    grade: string;
};

const gradePoints: Record<string, number> = {
    'A': 4.0,
    'B+': 3.5,
    'B': 3.0,
    'C+': 2.5,
    'C': 2.0,
    'D+': 1.5,
    'D': 1.0,
    'F': 0.0,
    'W': 0.0,
};

const gradeOptions = ['A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F', 'W'];

export default function StudyListComponent() {
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [subjectName, setSubjectName] = useState('');
    const [subjectGrade, setSubjectGrade] = useState('A');
    const [gpa, setGpa] = useState<number | null>(null);

    const addSubject = () => {
        const name = subjectName.trim();
        if (!name) return;

        setSubjects((prev) => [...prev, { name, grade: subjectGrade }]);
        setSubjectName("");
        setSubjectGrade("A");
        setGpa(null);
    };

    const removeSubject = (idx: number) => {
        setSubjects((prev) => prev.filter((_, i) => i !== idx));
        setGpa(null);
    };

    const calculateGPA = () => {
        const valid = subjects.filter((s) => s.grade !== "W");
        if (!valid.length) return setGpa(0);

        const total = valid.reduce((sum, s) => sum + gradePoints[s.grade], 0);
        setGpa(Number((total / valid.length).toFixed(2)));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-md bg-white shadow-md rounded-2xl p-6 space-y-4">
                <h2 className="text-xl font-semibold text-gray-800 text-center">
                    ระบบบันทึกรายวิชาและเกรด
                </h2>


                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="ชื่อวิชา"
                        value={subjectName}
                        onChange={(e) => setSubjectName(e.target.value)}
                        className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                    <select
                        value={subjectGrade}
                        onChange={(e) => setSubjectGrade(e.target.value)}
                        className="px-2 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                        {gradeOptions.map((g) => (
                            <option key={g} value={g}>
                                {g}
                            </option>
                        ))}
                    </select>
                    <button
                        onClick={addSubject}
                        className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                        เพิ่ม
                    </button>
                </div>


                <ul className="space-y-2">
                    {subjects.map((subj, idx) => (
                        <li
                            key={idx}
                            className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded-lg"
                        >
                            <span
                                className={`${subj.grade === "F" ? "text-red-600 font-semibold" : "text-gray-800"
                                    }`}
                            >
                                {subj.name} ({subj.grade})
                            </span>
                            <button
                                className="text-sm text-red-500 hover:underline"
                                onClick={() => removeSubject(idx)}
                            >
                                ลบ
                            </button>
                        </li>
                    ))}
                </ul>


                <button
                    onClick={calculateGPA}
                    disabled={subjects.length === 0}
                    className="w-full px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 transition"
                >
                    คำนวณ GPA
                </button>


                {gpa !== null && (
                    <div className="text-center text-lg font-bold text-gray-700">
                        GPA: {gpa}
                    </div>
                )}
            </div>
        </div>
    );
}