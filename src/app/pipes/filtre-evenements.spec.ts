import { FiltreEvenements } from './filtre-evenements';

describe('FiltreEvenements', () => {
  it('create an instance', () => {
    const pipe = new FiltreEvenements();
    expect(pipe).toBeTruthy();
  });
});