import { describe, it, expect } from 'vitest';
import { migrateData, INITIAL_DATA } from './App.jsx';

describe('migrateData', () => {
  it('should return the saved data as is if sections are empty', () => {
    const saved = { sections: [] };
    const migrated = migrateData(saved);
    expect(migrated).toEqual(saved);
  });

  it('should inject categories and item.category from template if missing', () => {
    const saved = {
      sections: [
        {
          id: 'anciennete',
          title: 'I. Ancienneté dans le grade',
          items: [
            { id: 1001, label: "Attestation d'exercice effectif (4 ans minimum)" },
            { id: 1002, label: "Années supplémentaires" }
          ]
        }
      ]
    };

    const migrated = migrateData(saved);

    expect(migrated.sections[0].categories).toBeDefined();
    expect(migrated.sections[0].categories.length).toBeGreaterThan(0);
    expect(migrated.sections[0].items[0].category).toBe('anc_base');
    expect(migrated.sections[0].items[1].category).toBe('anc_sup');
  });

  it('should not overwrite existing categories if already present', () => {
    const customCategories = [{ id: 'custom', label: 'Custom' }];
    const saved = {
      sections: [
        {
          id: 'anciennete',
          categories: customCategories,
          items: [
            { id: 1001, label: "Attestation", category: 'custom' }
          ]
        }
      ]
    };

    const migrated = migrateData(saved);
    expect(migrated.sections[0].categories).toEqual(customCategories);
    expect(migrated.sections[0].items[0].category).toBe('custom');
  });

  it('should leave unknown sections untouched', () => {
    const saved = {
      sections: [
        {
          id: 'unknown_section',
          title: 'Unknown',
          items: []
        }
      ]
    };

    const migrated = migrateData(saved);
    expect(migrated).toEqual(saved);
  });
});
