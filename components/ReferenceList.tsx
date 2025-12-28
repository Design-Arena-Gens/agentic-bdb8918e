import Link from "next/link";

type ReferenceListProps = {
  references: string[];
};

export function ReferenceList({ references }: ReferenceListProps) {
  if (!references.length) return null;

  return (
    <div className="mt-4 text-sm text-white/70">
      <p className="mb-2 font-medium text-white/80">References</p>
      <ul className="space-y-1 list-disc list-inside">
        {references.map((reference) => (
          <li key={reference}>
            <a
              href={reference}
              className="underline-offset-4 underline hover:text-accent-200"
              target="_blank"
              rel="noreferrer"
            >
              {reference}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
