import Team from '../js/app';

describe('Team', () => {
  test('add character', () => {
    const team = new Team();
    const char = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 1,
      attack: 40,
      defence: 10
    };
    team.add(char);
    expect(team.characters).toEqual([char]);
  });

  test('iterate characters', () => {
    const team = new Team();
    const char = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 1,
      attack: 40,
      defence: 10
    };
    team.add(char);

    const iterator = team[Symbol.iterator]();
    expect(iterator.next().value).toBe(char);
    expect(iterator.next().done).toBe(true);
  });
});