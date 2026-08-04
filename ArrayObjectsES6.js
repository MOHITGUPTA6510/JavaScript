const player = {
    username: "ShadowKnight",
    level: 12,
    stats: { hp: 120, mp: 50 },
    inventory: ["Potion", "Shield", "Boots"]
};

const {username , level} = player;

const newInventory = [...player.inventory , "Fire Sword"];

const leveledUpPlayer = {...player , level:13 };

console.log(newInventory);
console.log(leveledUpPlayer);
