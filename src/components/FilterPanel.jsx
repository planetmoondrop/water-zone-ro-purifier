import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { CATEGORIES, SOURCES, USE_CASES, TDS_BANDS } from "../config/site";

function Group({ title, children }) {
  return (
    <div className="border-b border-slate-100 py-6 first:pt-0">
      <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-navy">
        {title}
      </h4>
      {children}
    </div>
  );
}

function CheckRow({ checked, onChange, label, testid }) {
  return (
    <div className="flex items-center gap-3 py-1.5">
      <Checkbox
        id={testid}
        checked={checked}
        onCheckedChange={onChange}
        data-testid={testid}
        className="data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
      />
      <Label
        htmlFor={testid}
        className="cursor-pointer text-sm text-slate-600 font-normal"
      >
        {label}
      </Label>
    </div>
  );
}

export default function FilterPanel({ value, onChange }) {
  const toggle = (key, item) => {
    const arr = value[key] || [];
    onChange(
      key,
      arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item],
    );
  };

  return (
    <div data-testid="filter-panel">
      <Group title="Category">
        {CATEGORIES.map((c) => (
          <CheckRow
            key={c}
            testid={`products-filter-category-${c.toLowerCase().replace(/\s+/g, "-")}`}
            label={c}
            checked={value.category.includes(c)}
            onChange={() => toggle("category", c)}
          />
        ))}
      </Group>

      <Group title="Suitable For">
        {USE_CASES.map((u) => (
          <CheckRow
            key={u}
            testid={`products-filter-suitable-${u.toLowerCase()}`}
            label={u}
            checked={value.suitable.includes(u)}
            onChange={() => toggle("suitable", u)}
          />
        ))}
      </Group>

      <Group title="Water Source">
        {SOURCES.map((s) => (
          <CheckRow
            key={s}
            testid={`products-filter-source-${s.toLowerCase()}`}
            label={s}
            checked={value.source.includes(s)}
            onChange={() => toggle("source", s)}
          />
        ))}
      </Group>

      <Group title="Input TDS Range">
        <RadioGroup
          value={value.tds || undefined}
          onValueChange={(v) => onChange("tds", v === value.tds ? "" : v)}
          data-testid="products-filter-tds"
        >
          {TDS_BANDS.map((b) => (
            <div key={b.value} className="flex items-center gap-3 py-1.5">
              <RadioGroupItem
                value={b.value}
                id={`tds-${b.value}`}
                data-testid={`products-filter-tds-${b.value}`}
              />
              <Label
                htmlFor={`tds-${b.value}`}
                className="cursor-pointer text-sm text-slate-600 font-normal"
              >
                {b.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </Group>

      <div className="flex items-center justify-between py-6 border-b border-slate-100">
        <Label
          htmlFor="trending-switch"
          className="cursor-pointer text-sm font-semibold text-navy"
        >
          Trending only
        </Label>
        <Switch
          id="trending-switch"
          checked={value.trending}
          onCheckedChange={(v) => onChange("trending", v)}
          data-testid="products-filter-trending"
        />
      </div>
    </div>
  );
}
