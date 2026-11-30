'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { FiAlertCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { bookCamper } from '@/lib/api';
import type { BookingData } from '@/lib/types';

const EMPTY: BookingData = { name: '', email: '' };
type Errors = Partial<Record<keyof BookingData, string>>;

const NAME_REGEX =
  /^[A-Za-zА-Яа-яЁёІіЇїЄєҐґ]+(?:[ '’-][A-Za-zА-Яа-яЁёІіЇїЄєҐґ]+)*$/;
const EMAIL_REGEX = /^[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/;

function normalizeName(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/(^|[\s'’-])(\p{L})/gu, (_, sep: string, ch: string) => sep + ch.toUpperCase());
}

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function validate(v: BookingData): Errors {
  const errors: Errors = {};
  if (v.name.length < 2 || !NAME_REGEX.test(v.name)) {
    errors.name = 'Please enter your name.';
  }
  if (!EMAIL_REGEX.test(v.email)) {
    errors.email = 'Please enter your email.';
  }
  return errors;
}

function Field({
  name,
  autoComplete,
  label,
  type,
  value,
  error,
  hint,
  onChange,
  onBlur,
}: {
  name: string;
  autoComplete: string;
  label: string;
  type: string;
  value: string;
  error?: string;
  hint: string;
  onChange: (v: string) => void;
  onBlur: () => void;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="field">
      <div className={error ? 'field__box field__box--error' : 'field__box'}>
        {error && <span className="field__label">{label}</span>}
        <input
          id={`booking-${name}`}
          name={name}
          autoComplete={autoComplete}
          aria-label={label}
          type={type}
          placeholder={label}
          value={value}
          aria-invalid={Boolean(error)}
          onFocus={() => setFocused(true)}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => {
            setFocused(false);
            onBlur();
          }}
        />
        {error && <FiAlertCircle className="field__icon" />}
      </div>
      {error ? (
        <p className="field__error">{error}</p>
      ) : (
        focused && <p className="field__hint">{hint}</p>
      )}
    </div>
  );
}

export default function BookingForm({ camperId }: { camperId: string }) {
  const [form, setForm] = useState<BookingData>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});

  const mutation = useMutation({
    mutationFn: (body: BookingData) => bookCamper(camperId, body),
    onSuccess: (res) => {
      toast.success(res?.message || 'Your booking was sent successfully!');
      setForm(EMPTY);
    },
    onError: () => toast.error('Could not send the booking. Please try again.'),
  });

  const update = (key: keyof BookingData) => (v: string) => {
    setForm((f) => ({ ...f, [key]: v }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const normalizeOnBlur = (key: keyof BookingData) => () =>
    setForm((f) => ({
      ...f,
      [key]: key === 'name' ? normalizeName(f.name) : normalizeEmail(f.email),
    }));

  return (
    <form
      className="booking"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const data: BookingData = {
          name: normalizeName(form.name),
          email: normalizeEmail(form.email),
        };
        setForm(data);
        const found = validate(data);
        setErrors(found);
        if (Object.keys(found).length === 0) mutation.mutate(data);
      }}
    >
      <h2 className="booking__title">Book your campervan now</h2>
      <p className="booking__text">Stay connected! We are always ready to help you.</p>
      <Field
        name="name"
        autoComplete="name"
        label="Name*"
        type="text"
        value={form.name}
        error={errors.name}
        hint="Latin or Cyrillic letters, e.g. John or Іван"
        onChange={update('name')}
        onBlur={normalizeOnBlur('name')}
      />
      <Field
        name="email"
        autoComplete="email"
        label="Email*"
        type="email"
        value={form.email}
        error={errors.email}
        hint="Format: example@gmail.com"
        onChange={update('email')}
        onBlur={normalizeOnBlur('email')}
      />
      <button type="submit" className="btn btn--primary btn--block" disabled={mutation.isPending}>
        {mutation.isPending ? 'Sending…' : 'Send'}
      </button>
    </form>
  );
}