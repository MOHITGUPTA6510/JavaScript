const baseCharacter = {
  name: "Aria",
  level: 5,
  stats: { hp: 100, mp: 50 },
  items: ["Wooden Wand", "Cloth Robe"]
};

const lootFound = ["Magic Ring", "Spell Book"];

function upgradeCharacter(character , newItem){
    const newCharacter = {...character , level:6 , items:[...character.items , ...newItem]};
    console.log(newCharacter);
}

upgradeCharacter(baseCharacter , lootFound);