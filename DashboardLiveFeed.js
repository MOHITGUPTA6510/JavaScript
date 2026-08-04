async function getLatestPost(postId){
    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

        if(!response.ok){
            throw new Error(`post of ${postId} not fouund !`);
        }

        const data = await response.json();

        const {title , body} = data;
        console.log(`POST TITLE : ${title}`);
        console.log(`PREVIEW : ${body}`);

    }catch(error){
        console.log("Error Fetching data : " , error.message);
    }
}

getLatestPost(4);