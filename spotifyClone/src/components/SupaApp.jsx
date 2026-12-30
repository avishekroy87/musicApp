import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

function App() {
    const [tasks, setTasks] = useState([])

    const loadTasks = async () => {
        const { data, error } = await supabase
            .from('tasks')
            .select('*')


            console.log("data:", data)

console.log("error:", error)

        if (error) {
            console.error(error)
            return
        }

        setTasks(data)
    }

    useEffect(() => {
        loadTasks()
    }, [])

    return (
        <div>
            <h1>Tasks</h1>

            {tasks.map((task) => (
                <p key={task.id}>
                    {task.title}
                </p>
            ))}
        </div>
    )
}

export default App