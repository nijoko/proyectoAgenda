'use client';


interface Option {
  value: string;
  label: string;
}

interface Props {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
}

const DropdownList = ({
  options,
  value,
  onChange,
  label,
  className = "Input-primary",
}: Props) => {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="font-semibold text-sm text-black">{label}</label>}
      <select
        className={className}
        value={value}
        onChange={e => onChange(e.target.value)}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DropdownList;