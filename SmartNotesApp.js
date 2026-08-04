const NotesManager = {
    notes :[],
    nextId : 1,

    addNote(title , content){
        const newNotes = {
            id : this.nextId,
            title : title,
            content : content,
            timestamp : new Date().toLocaleTimeString()
        };

        this.notes.push(newNotes);
        this.nextId++;
    },
    async syncRemoteNotes(){
        try{
            const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=1`);

            if (!response.ok){
                throw new Error("Invild Work!");
            }

            const data  = await response.json();
            const newData = data.slice(0,3);

            for(const item of newData){
                this.addNote(item.title , item.body);
            }

        }catch(error){
            console.log("Error Message : " , error.message );
        }
    },

    searchNote(query){
        return this.notes.filter(items => items.title.toLowerCase().includes(query.toLowerCase()));
    }

};


async function runDashboard() {
    NotesManager.addNote("Grocery List", "Buy milk, eggs, and bread.");
    
    // Sync the remote entries
    await NotesManager.syncRemoteNotes();
    
    console.log("--- All Current Notes ---");
    console.log(NotesManager.notes);

    console.log("\n--- Searching for 'list' ---");
    const searchResults = NotesManager.searchNote("list");
    console.log(searchResults);
}

runDashboard();