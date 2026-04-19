import { createContext } from "react";
import useTasks from "./useTasks";
import useInCompleteTaskcroll from "./useInCompleteTaskScroll";
import { useMemo } from "react";

export const TasksContext = createContext({})

export const TasksProvider = (props) => {
    const { children } = props

    const {
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        toggleTaskComplete,  
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        dissapearingTaskId,
        appearingTaskId,
    } = useTasks()

    const {
        firstIncopmleteTaskRef,
        firstIncompleteTaskId,
    } = useInCompleteTaskcroll(tasks)

    const value = useMemo(() => ({
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        toggleTaskComplete,  
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        dissapearingTaskId,
        appearingTaskId,
        firstIncopmleteTaskRef,
        firstIncompleteTaskId,
    }), [
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        toggleTaskComplete,  
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        dissapearingTaskId,
        appearingTaskId,
        firstIncopmleteTaskRef,
        firstIncompleteTaskId,
    ])

    return (
        <TasksContext.Provider
            value = {value}
        >
            {children}  
        </TasksContext.Provider>
    )
}