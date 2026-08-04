async function getPokemon(names){
    try{
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${names}`);

        if(!response.ok){
            throw new Error(`Pokemon "${names}" not found. `);
        }

        const data = await response.json();
    
        const {name : pokename , id , height} = data;

        const {abilities : [{ability: {name : firstAbility }}]} = data;

        console.log(`Name : ${pokename} , ID : ${id} , Height : ${height} , Ability : ${firstAbility}`);
        return {name: pokename , id , height};
    } catch (error){
        console.log("Error fetching data: ",error.message);
    }
}
getPokemon("ditto");