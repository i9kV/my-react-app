import './todo.css'

import { useState } from "react";
import { useTodoStore } from "../store/todoStore";

export default function App() {
    const [text, setText] = useState("");
    const { todos, add, remove } = useTodoStore();

    const handleAdd = () => {
        if (text.trim()) {
            add(text);
            setText("");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">

            <div className="w-full max-w-md bg-white shadow-md rounded-2xl p-6 space-y-4">
                <h1 className="text-2xl font-bold mb-4">Todo List</h1>

                <div className="flex gap-2 mb-4">
                    <input
                        className="border px-2 py-1 rounded w-full"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="เพิ่มงานใหม่..."
                    />
                    <button
                        onClick={handleAdd}
                        className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                        เพิ่ม
                    </button>
                </div>


                <ul className="space-y-2">
                    {todos.length === 0 && <p className="text-gray-500">ยังไม่มีงาน</p>}
                    {todos.map((todo) => (
                        <li
                            key={todo.id}
                            className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded-lg"
                        >
                            <span>{todo.text}</span>
                            <button
                                onClick={() => remove(todo.id)}
                                className="text-red-500 hover:underline"
                            >
                                ลบ
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
