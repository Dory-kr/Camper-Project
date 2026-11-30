'use client';

import { BsMap } from 'react-icons/bs';
import { FiX } from 'react-icons/fi';
import type { FilterOption, Filters } from '@/lib/types';

interface Props {
  value: Filters;
  forms: FilterOption[];
  engines: FilterOption[];
  transmissions: FilterOption[];
  onChange: (filters: Filters) => void;
  onSearch: () => void;
  onClear: () => void;
}

function RadioGroup({
  title,
  name,
  options,
  value,
  onChange,
}: {
  title: string;
  name: string;
  options: FilterOption[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="group">
      <legend>{title}</legend>
      {options.map((o) => (
        <label key={o.value} className="radio">
          <input
            type="radio"
            name={name}
            value={o.value}
            checked={value === o.value}
            onChange={() => onChange(o.value)}
          />
          {o.label}
        </label>
      ))}
    </fieldset>
  );
}

export default function FiltersPanel({
  value,
  forms,
  engines,
  transmissions,
  onChange,
  onSearch,
  onClear,
}: Props) {
  const set = (key: keyof Filters) => (v: string) => onChange({ ...value, [key]: v });

  return (
    <form
      className="filters"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <label className="location">
        <span className="location__label">Location</span>
        <span className="location__field">
          <BsMap />
          <input
            id="location"
            name="location"
            autoComplete="address-level2"
            type="text"
            placeholder="City"
            value={value.location}
            onChange={(e) => set('location')(e.target.value)}
          />
        </span>
      </label>

      <h2 className="filters__title">Filters</h2>
      <RadioGroup title="Camper form" name="form" options={forms} value={value.form} onChange={set('form')} />
      <RadioGroup title="Engine" name="engine" options={engines} value={value.engine} onChange={set('engine')} />
      <RadioGroup
        title="Transmission"
        name="transmission"
        options={transmissions}
        value={value.transmission}
        onChange={set('transmission')}
      />

      <div className="filters__actions">
        <button type="submit" className="btn btn--primary btn--block">
          Search
        </button>
        <button type="button" className="btn btn--outline btn--block" onClick={onClear}>
          <FiX /> Clear filters
        </button>
      </div>
    </form>
  );
}