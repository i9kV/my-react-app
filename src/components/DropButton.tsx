import { useCourseStore } from "../store/courseStore";

export default function DropButton({ id }: { id: number }) {
    const dropCourse = useCourseStore((s) => s.dropCourse);

    return (
        <button
            onClick={() => dropCourse(id)}
            className="text-red-500 hover:underline"
        >
            ถอน
        </button>
    );
}
