import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { useEffect, useId, useState } from "react";
// import from react icons
import { MdClose } from "react-icons/md";

interface AutoCompleteProps {
  options: string[];
  value: string;
  label: string;
  placeholder: string;
  required?: boolean;
  errorMessage?: string;
  onChange: (value: string) => void;
}

export default function AutoComplete({
  options,
  value,
  label,
  placeholder,
  onChange,
  required,
  errorMessage,
}: AutoCompleteProps) {
  const inputId = useId();
  const [query, setQuery] = useState("");

  useEffect(() => {
    setQuery("");
  }, [value]);

  const filteredOptions =
    query === ""
      ? options
      : options.filter((option) =>
          option.toLowerCase().includes(query.toLowerCase()),
        );

  return (
    <Combobox
      value={value}
      onChange={(selected: string | null) => {
        if (selected === null) return;
        onChange(selected);
        setQuery("");
      }}
      immediate>
      <div className="flex w-full flex-col justify-start">
        <label
          htmlFor={inputId}
          className="m-2 text-left text-base text-shadow-black-background-black">
          {label}
          {required && (
            <>
              <span>*</span>
              <span className="text-xs"> (required)</span>
            </>
          )}
        </label>

        <div className="relative w-full">
          <div className="relative">
            <ComboboxInput
              id={inputId}
              required={required}
              displayValue={(selected: string) => selected}
              placeholder={placeholder}
              onChange={(event) => setQuery(event.target.value)}
              className="shadow-md shadow-black border-2 border-border-default p-2 pr-10 w-full text-black placeholder-neutral-800 rounded-3xl bg-neutral-100 tracking-wide h-10 caret-[#ff7f00]"
            />
            {value && (
              <button
                type="button"
                aria-label={`clear ${label}`}
                onClick={() => {
                  setQuery("");
                  onChange("");
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-black">
                <MdClose size={20} aria-hidden="true" />
              </button>
            )}
          </div>
          <ComboboxOptions className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-2xl border-2 border-border-default bg-black shadow-md shadow-white">
            {filteredOptions.map((option) => (
              <ComboboxOption
                key={option}
                value={option}
                className="block w-full cursor-pointer px-4 py-2 text-left text-sm text-white data-focus:bg-white/10">
                {option}
              </ComboboxOption>
            ))}
          </ComboboxOptions>
          <p
            className="text-red-200 text-xs mt-1 ml-2 min-h-5 transition-opacity duration-300"
            style={{
              visibility: errorMessage ? "visible" : "hidden",
              opacity: errorMessage ? 1 : 0,
            }}>
            {errorMessage || " "}
          </p>
        </div>
      </div>
    </Combobox>
  );
}
