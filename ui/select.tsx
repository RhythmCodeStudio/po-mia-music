"use client";

import {
  Listbox,
  ListboxButton,
  Label,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";

interface SelectProps {
  label: string;
  placeholder: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  required?: boolean;
  showPlaceholderOption?: boolean
}

export default function Select({
  label,
  placeholder,
  value,
  options,
  onChange,
  showPlaceholderOption,
  required
}: SelectProps) {
  const selected = options.find((option) => option.value === value);

  return (
    <Listbox value={value} onChange={onChange}>
      <div className="relative flex flex-col w-full">
        <Label className="m-2 text-left text-shadow-black-background-black">
          {label}
        </Label>
        <ListboxButton className="flex items-center justify-between shadow-md shadow-black border-2 border-border-default p-2 w-full text-black rounded-3xl bg-neutral-100 tracking-wide h-10">
          {selected?.label ?? placeholder}
          <span aria-hidden="true">{"\u25BE"}</span>
        </ListboxButton>
        <ListboxOptions className="absolute top-full z-50 mt-1 max-h-60 w-full overflow-auto rounded-2xl bg-neutral-100 text-black shadow-lg">
          {showPlaceholderOption && (
            <ListboxOption value="" className="cursor-pointer p-2 data-focus:bg-neutral-300">
              {placeholder}
            </ListboxOption>
          )}
          {options.map((option) => (
            <ListboxOption
              key={option.value}
              value={option.value}
              className="cursor-pointer p-2 data-focus:bg-neutral-300 data-selected:font-bold"
            >
              {option.label}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
      <div aria-hidden="true" className="mt-1 min-h-5" />
    </Listbox>
  );
}