import { useRef } from "react"

const useInCompleteTaskcroll = (tasks) => {
    const firstIncopmleteTaskRef = useRef(null)
    const firstIncompleteTaskId = tasks.find(({ isDone }) => !isDone)?.id

    return {
        firstIncopmleteTaskRef,
        firstIncompleteTaskId,
    }
}



export default useInCompleteTaskcroll