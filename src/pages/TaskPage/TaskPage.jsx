import { useState, useEffect } from "react"
import tasksAPI from "@/shared/api"

const TaskPage = (props) => {
    const { params } = props
    const taskId = params?.id

    const [task, setTask] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false)

    useEffect ( () => {
        if (!taskId) {
            setIsLoading(false)
            setHasError(true)
            return
        }


        tasksAPI.getById(taskId)
            .then( (taskData) => {
                setTask(taskData)
                setHasError(false)
            })
            .catch( () => {
                setHasError(true)
            })
            .finally( () => {
                setIsLoading(false)
            })
    }, [taskId])

    if (isLoading) {
        return <div>Loading...</div>
    }
 
    if (hasError) {
        return <div>Task not found</div>
    }

    return (
        <div>
            <h1>{task.title}</h1>
            <p>{task.isDone ? 'Task is done' : 'Task is not done yet'}</p>
        </div>
    )
}

export default TaskPage