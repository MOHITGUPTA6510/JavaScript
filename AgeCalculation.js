function genrateBio(name , birthYear , currentYear){
    let presentAge = currentYear - birthYear;
    return (`Hi, my name is ${name} and I an ${presentAge} years old. `)
}

console.log(genrateBio("mohit ", 2006 , 2026));