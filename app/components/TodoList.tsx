"use client"

import { useState } from "react"

interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

export default function TodoList() {


    const [tasks, setTasks] = useState<Todo[]>([
        {id: "a1", text: 'Learn ReactJS', completed: false},
        {id: "a2", text: 'Learn NextJS', completed: false},
        {id: "a3", text: 'Learn Typescript', completed: false}
    ]);
    const [newTask, setNewTask] = useState("")


    function handleAddTask(): void {
        if (newTask.trim() === ""){
            return;
        } 
        const taskId = crypto.randomUUID();
            setTasks((prev) => [{id: taskId, text: newTask, completed: false}, ...prev])
            setNewTask("")
    }

    function handleDeleteTask(id: string): void {
       setTasks((prev) => prev.filter(t => t.id !== id))
    }

    function handleToggle(id: string): void {
       setTasks((prev) => prev.map(t => t.id === id ? {...t, completed: !t.completed} : t))
    }
  return (
    <>
    <h1>TodoList</h1>
    <div className="max-w-5xl py-1.5 px-3.5 flex justify-between items-center 
        rounded-lg border border-green-400">
        <input type="text" placeholder="Add Todo..." 
        className="outline-none" value={newTask}
        onChange={(e: React.ChangeEvent<HTMLInputElement>)=> setNewTask(e.target.value)}/>
        <button className="bg-white py-0.5 px-2.5 
        min-w-24 text-black rounded-lg 
        hover:bg-white/50 cursor-pointer"
        onClick={() => handleAddTask()}>Add Todo</button>
    </div>

    <div className="min-w-[20rem] mt-8">
        <ul className="bg-white text-black 
        py-3.5 px-5 w-full 
        rounded-lg space-y-4">
            {tasks.map((t) => (
                <li key={t.id} 
                className={`flex justify-between items-center 
                ${t.completed ? "line-through opacity-25" :""}`}>
                    <input type="checkbox" checked={t.completed} 
                    className="w-5 h-5" onChange={() => handleToggle(t.id)} />
                    <span className="font-bold text-lg">{t.text}</span>
                    <button disabled={t.completed} 
                    className={`bg-black text-white rounded-lg px-4 py-1.5
                    hover:bg-black/80 ${t.completed ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    onClick={() => handleDeleteTask(t.id)}>Delete</button>
                </li>
            ))}
        </ul>
    </div>
    </>
  )
}