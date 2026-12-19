interface FormInputProps {
  inputType: string;
  label: string;
  name: string;
  type: string;
  placeholder: string;
  disabled?: boolean;
  value: any;
  required: boolean;
  autoComplete: string;
  errorMessage: string;
  idPrefix?: string;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setState: React.Dispatch<React.SetStateAction<any>>,
  ) => void;
  setStateVariable: React.Dispatch<React.SetStateAction<any>>;
}

export default function FormInput({
  inputType,
  label,
  name,
  type,
  placeholder,
  value,
  required,
  autoComplete,
  errorMessage,
  disabled = false,
  idPrefix = "",
  handleChange,
  setStateVariable,
}: FormInputProps) {
  const uniqueInputId = idPrefix ? `${idPrefix}-${name}` : name;
  return (
    <div className="flex flex-col justify-start w-full text-shadow-black-background-black">
      <label className="m-2 text-left text-base" htmlFor={uniqueInputId}>
        {label}
        {required && (
          <>
            <span>*</span>
            <span className="text-xs"> (required)</span>
          </>
        )}
      </label>
      {inputType === "textarea" ? (
        <textarea
          autoComplete="off"
          maxLength={1000}
          onChange={(e) => handleChange(e, setStateVariable)}
          value={value}
          required={required}
          name={name}
          placeholder={placeholder}
          disabled={disabled}
          id={uniqueInputId}
          className="shadow-md shadow-black border-2 border-border-default p-2 w-full text-black placeholder-neutral-800 rounded-3xl bg-neutral-100 tracking-wide h-80 resize-none caret-[#ff7f00] disabled:bg-gray-400 disabled:text-gray-700 disabled:cursor-not-allowed"
        />
      ) : (
        <input
          className="shadow-md shadow-black border-2 border-border-default p-2 w-full text-black placeholder-neutral-800 rounded-3xl bg-neutral-100 tracking-wide h-10 caret-[#ff7f00] disabled:bg-gray-400 disabled:text-gray-700 disabled:cursor-not-allowed"
          disabled={disabled}
          type={type}
          id={uniqueInputId}
          name={name}
          placeholder={placeholder}
          value={value}
          required={required}
          autoComplete={autoComplete}
          onChange={(e) => handleChange(e, setStateVariable)}
        />
      )}
      <p
        className="text-red-200 text-xs mt-1 ml-2 min-h-5 transition-opacity duration-300"
        style={{
          visibility: errorMessage ? "visible" : "hidden",
          opacity: errorMessage ? 1 : 0,
        }}>
        {errorMessage || " "}
      </p>
    </div>
  );
}
