'use client';

import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import {
  CustomDurationInputsProps,
  CustomDurationValue,
} from '@/types/admin/users';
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
    <div className="flex flex-1 items-center gap-2 bg-card h-12 justify-center rounded-sm px-2">
      {fields.map(({ key, label }) => (
        <Label key={key} className="flex items-center gap-1">
          <span className="text-sm text-foreground">{label}</span>
          <Input
            type="number"
            min={0}
            value={value[key]}
            onChange={handleChange(key)}
            className="
    w-8 border rounded-none border-foreground bg-transparent pl-2 pr-1 py-1 text-sm
    outline-none
    hover:border-border
    focus:border-border focus:ring-0 focus:outline-none
    focus-visible:ring-0 focus-visible:outline-none
    [appearance:textfield]
    [&::-webkit-outer-spin-button]:appearance-none
    [&::-webkit-inner-spin-button]:appearance-none
  "
          />
        </Label>
      ))}
    </div>
  );
};
