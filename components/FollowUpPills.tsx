import clsx from "clsx";

type FollowUpPillsProps = {
  options: string[];
  onSelect: (option: string) => void;
  disabled?: boolean;
};

export function FollowUpPills({ options, onSelect, disabled }: FollowUpPillsProps) {
  if (!options.length) return null;

  return (
    <ul className="flex flex-wrap gap-2 mt-4">
      {options.map((option) => (
        <li key={option}>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onSelect(option)}
            className={clsx(
              "rounded-full border border-accent-400/30 px-4 py-2 text-sm",
              "bg-accent-500/10 text-accent-100 hover:bg-accent-500/20",
              "disabled:opacity-40 disabled:cursor-not-allowed"
            )}
          >
            {option}
          </button>
        </li>
      ))}
    </ul>
  );
}
