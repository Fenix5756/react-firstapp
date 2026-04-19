const URL = 'http://localhost:3001/tasks'

const header = {
    'Content-Type': 'application/json',
}

const serverAPI = {
    getAll: () => {
        return fetch(URL)
            .then((response) => response.json())
        },

    getById: (id) => {
        return fetch(`${URL}/${id}`)
            .then((response) => response.json())
    },

    add: (task) => {
        return fetch(URL, {
            method: 'POST',
            headers: header,
            body: JSON.stringify(task),
        })
            .then(response => response.json())
        },

    delete: (id) => {
        return fetch(`${URL}/${id}`, {
        method: 'DELETE',
        })
    },

    deleteAll: (tasks) => {
        return Promise.all(
                tasks.map(({ id }) => {
                    return tasksAPI.delete(id)
                })
            )
    },

    toggleComplete: (id, isDone) => {
        return fetch(`${URL}/${id}`, {
            method: "PATCH",
            headers: header,
            body: JSON.stringify({ isDone })
        })
    },

}

export default serverAPI