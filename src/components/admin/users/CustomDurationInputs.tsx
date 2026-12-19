'use client';

import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { CustomDurationInputsProps, CustomDurationValue } from '@/types/admin';
import React, { JSX } from 'react';

export const CustomDurationInputs: React.FC<CustomDurationInputsProps> = ({
  value,
  onChange,
  labels,
}): JSX.Element => {
  const handleChange =
    (field: keyof CustomDurationValue) =>
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      onChange({ ...value, [field]: e.target.value });
    };

  const fields: Array<{ key: keyof CustomDurationValue; label: string }> = [
    { key: 'days', label: labels.days },
    { key: 'weeks', label: labels.weeks },
    { key: 'months', label: labels.months },
  ];

  return (
    <div className="flex items-center gap-3">
      {fields.map(({ key, label }) => (
        <Label key={key} className="flex items-center gap-1.5">
          <span className="text-sm text-foreground">{label}</span>
          <Input
            type="number"
            min={0}
            value={value[key]}
            onChange={handleChange(key)}
            className="w-10 rounded-md border border-foreground bg-transparent px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
        </Label>
      ))}
    </div>
  );
};
