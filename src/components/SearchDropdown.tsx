import { useState } from "react";

interface SearchDropdownProps {
  options?: string[];
  value: string;
  setValue: (val: string) => void;
  onSelect?: (val: string) => void;
  placeholder?: string;
}

export default function SearchDropdown({
  options = [],
  value,
  setValue,
  onSelect = () => {},
  placeholder = "Selectionnez ...",
}: SearchDropdownProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [focusOptions, setFocusOptions] = useState(false);

  const filteredOptions = options.filter((opt) =>
    opt?.toLowerCase().includes(value.toLowerCase())
  );

  const handleSelect = (selectedValue : any) => {
    setValue(selectedValue);
    setShowDropdown(false);
    onSelect(selectedValue);
  };

  return (
    <div className="relative w-full" onMouseEnter={() =>setFocusOptions(true)} onMouseLeave={() =>setFocusOptions(false)}>
      <input
        type="text"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setShowDropdown(true);
        }}
        onFocus={() => setShowDropdown(true)}
        onBlur={() => {
          if (!focusOptions) {
            setShowDropdown(false);
          }
        }}
        placeholder={placeholder}
        className="w-full px-4 py-2 border-none outline-none"
      />

      {showDropdown && filteredOptions.length > 0 && (
        <ul className="-left-5 absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-48 overflow-y-auto">
          {filteredOptions.map((option) => (
            <li
              key={option}
              onClick={() => handleSelect(option)}
              className="px-4 py-2 cursor-pointer hover:bg-blue-100"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
