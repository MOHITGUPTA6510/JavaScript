const party = [
  { name: "Garrick", class: "Warrior", hp: 80, isDefending: true },
  { name: "Lyra", class: "Mage", hp: 25, isDefending: false },
  { name: "Eldrin", class: "Ranger", hp: 0, isDefending: false }
];

function processTurn(partyMembers){
    return partyMembers
        .filter(items => items.hp > 0)
        .map(items => {
            const damage = items.isDefending ? 10:20;

            return {
                ...items,
                hp: items.hp -damage
            };
        });
}

const partyAfterTurn = processTurn(party);
console.log(partyAfterTurn);