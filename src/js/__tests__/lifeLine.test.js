import lifeLine from '../lifeLine';

test('check level life >50', () => {
let user1 = {name: 'Маг', health: 51};
  const result = lifeLine(user1);

  expect(result).toBe('wounded');
});

test('check level life <50', () => {
let user2 = {name: 'Стрелок', health: 49};
  const result = lifeLine(user2);

  expect(result).toBe('wounded');
});

test('check level life <15', () => {
let user3 = {name: 'Мечник', health: 7};
  const result = lifeLine(user3);

  expect(result).toBe('wounded');
});