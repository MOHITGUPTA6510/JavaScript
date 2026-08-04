async function getHighPriorityAlerts(targetUserId){
    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos`);

        if (!response.ok){
            console.log(`Invalid User ID : ${targetUserId} not found!`);
        }

        const data  = await response.json();

        const newData = data
            .filter(items => items.userId === targetUserId && items.completed === false)
            .map(items => ({title : items.title}));

        const [{title}] = newData;
        console.log(newData);

    }
    catch(error){
        console.log("Error message : " , error.message);
    }
}

getHighPriorityAlerts(1);