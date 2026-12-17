import { TestBed } from '@angular/core/testing';

import { VariablesService } from './variables.service';

describe('VariablesService', () => {
  let service: VariablesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VariablesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  const compare = (source: string, destination: string) =>
    service.compareVariables(
      service.extractVariables(source),
      service.extractVariables(destination)
    );

  it('reports a date variable used as a plain string', () => {
    const result = compare('Due {d, date, short}', 'Due {d}');
    expect(result.errors).toEqual([
      {
        message:
          'is a date or time variable in the source message, but is not used like that in the destination message',
        name: 'd'
      }
    ]);
  });

  it('reports a time variable used as a number', () => {
    const result = compare('At {t, time}', 'At {t, number}');
    expect(result.errors.map(error => error.name)).toEqual(['t']);
    expect(result.errors[0].message).toContain('date or time variable');
  });

  it('reports a duration variable used as a plain string', () => {
    const result = compare('Took {s, duration}', 'Took {s}');
    expect(result.errors).toEqual([
      {
        message:
          'is a duration variable in the source message, but is not used like that in the destination message',
        name: 's'
      }
    ]);
  });

  it('reports a number variable used as a date', () => {
    const result = compare('{n, number} items', '{n, date} items');
    expect(result.errors).toEqual([
      {
        message:
          'is a number variable in the source message, but is used in an incompatible way in the destination message',
        name: 'n'
      }
    ]);
  });

  it('names the variable when a plural argument is no longer used', () => {
    const result = compare(
      '{n, plural, one {# item} other {# items}}',
      '{n, plural, one {an item} other {items}}'
    );
    expect(result.warnings.map(warning => warning.name)).toEqual(['n']);
  });

  it('reports nothing when date variables match', () => {
    const result = compare('On {d, date}', 'Le {d, date}');
    expect(result).toEqual({ errors: [], warnings: [] });
  });
});
