const TodoApp = {
    todos : [],
    nextId : 1,

    addTodo(text){
        const newTodo = {
            id : this.nextId,
            text : text,
            completed : false
        };

        this.todos.push(newTodo);
        this.nextId++;
    },

    toggleTodo(id){
        const data = this.todos.find(items => items.id === id);
        if(data){
            data.completed = !data.completed;
        }
    },

    deleteTodo(id){
        this.todos = this.todos.filter(items => items.id !== id);
    },

    clearCompleted(){
        this.todos = this.todos.filter(items => items.completed === false);
    },

    getPendingCount(){
        const counting = this.todos.filter(items => items.completed === false);

        console.log(counting.length);
    }
};

TodoApp.addTodo("Master ES6 JavaScript");
TodoApp.addTodo("Build the Todo engine");
TodoApp.toggleTodo(2);
TodoApp.deleteTodo(1); 
TodoApp.clearCompleted();

console.log(TodoApp.todos);
TodoApp.getPendingCount();