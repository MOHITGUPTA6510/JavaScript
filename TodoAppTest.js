const TodoApp = {
    todos : [],
    nextId: 1,

    addTodo(text) {
        const newTodo = {
            id : this.nextId,
            text : text,
            completed : false
        };

        this.todos.push(newTodo);
        this.nextId++;

    },

    toggleTodo(id){
        const foundTodo = this.todos.find(item => item.id === id);
        if(foundTodo){
            foundTodo.completed = !foundTodo.completed;
        }
    },

    deleteTodo(id){
        this.todos = this.todos.filter(item => item.id !== id);
    }
} 

TodoApp.addTodo("Master ES6 JavaScript");
TodoApp.addTodo("Build the Todo engine");
TodoApp.toggleTodo(2);
TodoApp.deleteTodo(1); 

console.log(TodoApp.todos);