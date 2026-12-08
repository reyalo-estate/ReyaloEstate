import { Bath, BedDouble, Building2, Layers, ParkingSquare, Ruler } from "lucide-react";
import { propertyFacts, propertySpecFields, type PropertySpecs as Specs } from "@/lib/property-specs";

const icons = {
  bedrooms: BedDouble,
  bathrooms: Bath,
  commercialUse: Building2,
  floor: Layers,
  parkingSpaces: ParkingSquare,
};

export function PropertyFacts({ type, size, specs, title, detailed = false }: {
  type: string;
  size: string;
  specs?: Specs;
  title?: string;
  detailed?: boolean;
}) {
  const facts = propertyFacts(type, size, specs, title);
  if (!detailed) {
    return (
      <ul className="flex flex-wrap gap-1.5" aria-label="Property features">
        {facts.map(({ key, label, value }) => {
          const Icon = icons[key as keyof typeof icons] || Ruler;
          return (
            <li key={key} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2 py-1 text-[11px] font-medium text-forest">
              <Icon size={13} aria-hidden="true" />
              {key === "area" || key === "bedrooms" || key === "commercialUse" ? value : `${label} · ${value}`}
            </li>
          );
        })}
      </ul>
    );
  }
  return (
    <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {facts.map(({ key, label, value }) => {
        const Icon = icons[key as keyof typeof icons] || Ruler;
        return (
          <div key={key} className="min-w-0 rounded-2xl border border-emerald-900/10 bg-gradient-to-br from-emerald-50 to-white p-3.5 sm:p-4">
            <dt className="text-xs font-medium text-emerald-800">
              <span className="mb-2 grid h-8 w-8 place-items-center rounded-lg bg-emerald-100 text-forest"><Icon size={16} aria-hidden="true" /></span>
              {label}
            </dt>
            <dd className="mt-1 break-words text-sm font-bold text-ink sm:text-base">{value}</dd>
          </div>
        );
      })}
    </dl>
  );
}

export function PropertySpecInputs({ type, inputClass, specs }: { type: string; inputClass: string; specs?: Specs }) {
  return propertySpecFields(type).map(({ name, label, unit, min, max, step, placeholder }) => (
    <label key={name} className="block text-xs font-semibold text-forest">
      <span className="mb-1.5 block">{unit ? `${label} (${unit})` : label}</span>
      <input
        className={inputClass}
        name={name}
        type={min == null ? "text" : "number"}
        min={min}
        max={max}
        maxLength={min == null ? 80 : undefined}
        step={step}
        placeholder={placeholder}
        defaultValue={specs?.[name] ?? ""}
      />
    </label>
  ));
}
