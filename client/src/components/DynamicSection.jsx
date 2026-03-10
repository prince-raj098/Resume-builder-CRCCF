const DynamicSection = ({
  title,
  fields,
  entries,
  onAdd,
  onRemove,
  onChange,
  emptyTemplate,
}) => {
  return (
    <section className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button
          type="button"
          onClick={() => onAdd(emptyTemplate)}
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
        >
          Add Entry
        </button>
      </div>
      {entries.map((entry, idx) => (
        <div key={idx} className="mb-4 rounded border p-3">
          <div className="mb-2 flex justify-between">
            <p className="font-medium">Entry #{idx + 1}</p>
            <button
              type="button"
              onClick={() => onRemove(idx)}
              className="rounded bg-red-600 px-2 py-1 text-xs text-white"
            >
              Remove
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {fields.map((f) => (
              <input
                key={f.name}
                className="w-full rounded border p-2"
                placeholder={f.label}
                value={entry[f.name] || ""}
                onChange={(e) => onChange(idx, f.name, e.target.value)}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default DynamicSection;
