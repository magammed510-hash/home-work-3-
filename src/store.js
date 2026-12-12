
let User = [
  { id: 1, name: "Muhammad" },
  { id: 2, name: "Ali" }
];

let User2 = [
  { id: 1, email: "muhammad@gmail.com" },
  { id: 2, age: 18 }
];

let User3 = [
  { id: 1, city: "Dushanbe" },
  { id: 3, name: "Ahmad" }
];

let Result = [];

for (let i = 0; i < User.length; i++) {
  Result.push({ ...User[i] });
}

let All = [User2, User3];

for (let i = 0; i < All.length; i++) {
  for (let j = 0; j < All[i].length; j++) {

    let current = All[i][j];
    let found = false;

    for (let k = 0; k < Result.length; k++) {

      if (Result[k].id === current.id) {

        for (let key in current) {
          Result[k][key] = current[key];
        }

        found = true;
        break;
      }
    }

    if (found === false) {
      Result.push({ ...current });
    }
  }
}

console.log(Result);
