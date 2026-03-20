export default class Team {
  constructor() {
    this.characters = [];
  }

  add(character) {
    this.characters.push(character);
  }

  [Symbol.iterator] () {
    let i = 0;
    const characters = this.characters;

    return {
      next() {
        if (i < characters.length) {
          return {
            value: characters[i++],
            done: false
          };
        }

        return {
          value: undefined,
          done: true
        };
      }
    };
  }
}

