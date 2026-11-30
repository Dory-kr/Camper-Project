'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { FiAlertCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { bookCamper } from '@/lib/api';
import type { BookingData } from '@/lib/types';

const EMPTY: BookingData = { name: '', email: '' };
type Errors = Partial<Record<keyof BookingData, string>>;

function validate(v: BookingData): Errors {
  const errors: Errors = {};
  if (!/^[\p{L}][\p{L}\s'’-]{1,}$/u.test(v.name.trim())) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = 'Please enter your email.';
  return errors;
}

function Field({
  label,
  type,
  value,
  error,
  onChange,
}: {
  label: string;
  type: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="field">
      <div className={error ? 'field__box field__box--error' : 'field__box'}>
        {error && <span className="field__label">{label}</span>}
        <input
          type={type}
          placeholder={label}
          value={value}
          aria-invalid={Boolean(error)}
          onChange={(e) => onChange(e.target.value)}
        />
        {error && <FiAlertCircle className="field__icon" />}
      </div>
      {error && <p className="field__error">{error}</p>}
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

  return (
    <form
      className="booking"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const found = validate(form);
        setErrors(found);
        if (Object.keys(found).length === 0) mutation.mutate(form);
      }}
    >
      <h2 className="booking__title">Book your campervan now</h2>
      <p className="booking__text">Stay connected! We are always ready to help you.</p>
      <Field label="Name*" type="text" value={form.name} error={errors.name} onChange={update('name')} />
      <Field label="Email*" type="email" value={form.email} error={errors.email} onChange={update('email')} />
      <button type="submit" className="btn btn--primary btn--block" disabled={mutation.isPending}>
        {mutation.isPending ? 'Sending…' : 'Send'}
      </button>
    </form>
  );
}