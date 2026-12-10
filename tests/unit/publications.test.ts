import { describe, expect, it } from 'vitest';
import { groupPublications, splitAuthors, type PublicationType } from '../../src/lib/publications';

const publication = (id: string, type: PublicationType, year: number) => ({ id, data: { type, year } });

describe('groupPublications', () => {
  const groups = groupPublications([
    publication('patent-2015', 'patent', 2015),
    publication('conf-2010', 'conference', 2010),
    publication('conf-2023-a', 'conference', 2023),
    publication('conf-2023-b', 'conference', 2023),
  ]);

  it('drops empty categories and keeps the display order', () => {
    expect(groups.map((group) => group.type)).toEqual(['conference', 'patent']);
    expect(groups[0].label).toBe('Conference Papers');
  });

  it('sorts newest first and keeps the input order within a year', () => {
    expect(groups[0].items.map((item) => item.id)).toEqual(['conf-2023-a', 'conf-2023-b', 'conf-2010']);
  });
});

describe('splitAuthors', () => {
  it('marks every occurrence of the name', () => {
    expect(splitAuthors('A, Zhihua Lai, B', 'Zhihua Lai')).toEqual([
      { text: 'A, ', highlight: false },
      { text: 'Zhihua Lai', highlight: true },
      { text: ', B', highlight: false },
    ]);
  });

  it('handles the name at the start, alone, or missing', () => {
    expect(splitAuthors('Zhihua Lai, B', 'Zhihua Lai')[0]).toEqual({ text: 'Zhihua Lai', highlight: true });
    expect(splitAuthors('Zhihua Lai', 'Zhihua Lai')).toEqual([{ text: 'Zhihua Lai', highlight: true }]);
    expect(splitAuthors('A, B', 'Zhihua Lai')).toEqual([{ text: 'A, B', highlight: false }]);
  });
});
