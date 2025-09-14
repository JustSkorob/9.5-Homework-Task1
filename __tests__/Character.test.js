import Character from '../src/Character';
import Bowman from '../src/Bowman';
import Swordsman from '../src/Swordsman';
import Magician from '../src/Magician';
import Daemon from '../src/Daemon';
import Undead from '../src/Undead';
import Zombie from '../src/Zombie';

describe('Character и дочерние классы', () => {
  test('должен создать персонажа с корректным именем и типом', () => {
    const char = new Character('Герой', 'Bowman');
    expect(char.name).toBe('Герой');
    expect(char.type).toBe('Bowman');
    expect(char.health).toBe(100);
    expect(char.level).toBe(1);
  });

  test('должен выбросить ошибку при некорректном имени', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
    expect(() => new Character('ОченьДлинноеИмя', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
    expect(() => new Character(123, 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('должен выбросить ошибку при некорректном типе', () => {
    expect(() => new Character('Герой', 'Invalid')).toThrow('Тип должен быть одним из: Bowman, Swordsman, Magician, Daemon, Undead, Zombie');
  });

  test('должен создать Bowman с корректными характеристиками', () => {
    const bowman = new Bowman('Лучник');
    expect(bowman.name).toBe('Лучник');
    expect(bowman.type).toBe('Bowman');
    expect(bowman.health).toBe(100);
    expect(bowman.level).toBe(1);
    expect(bowman.attack).toBe(25);
    expect(bowman.defence).toBe(25);
  });

  test('должен создать Swordsman с корректными характеристиками', () => {
    const swordsman = new Swordsman('Рыцарь');
    expect(swordsman.attack).toBe(40);
    expect(swordsman.defence).toBe(10);
  });

  test('должен создать Magician с корректными характеристиками', () => {
    const magician = new Magician('Волшебник');
    expect(magician.attack).toBe(10);
    expect(magician.defence).toBe(40);
  });

  test('должен создать Daemon с корректными характеристиками', () => {
    const daemon = new Daemon('Демон');
    expect(daemon.attack).toBe(10);
    expect(daemon.defence).toBe(40);
  });

  test('должен создать Undead с корректными характеристиками', () => {
    const undead = new Undead('Призрак');
    expect(undead.attack).toBe(25);
    expect(undead.defence).toBe(25);
  });

  test('должен создать Zombie с корректными характеристиками', () => {
    const zombie = new Zombie('Зомби');
    expect(zombie.attack).toBe(40);
    expect(zombie.defence).toBe(10);
  });
});
