interface SortSelectProps {
  value: string;
  onChange: (value: string) => void;
}

const SortSelect = ({
  value,
  onChange,
}: SortSelectProps) => {
  return (
    <div>
      <label
        htmlFor="sort"
        className="mb-2 block text-sm font-medium"
      >
        Sort By
      </label>

      <select
        id="sort"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
      >
        <option value="">Default</option>
        <option value="price-low-high">
          Price: Low to High
        </option>
        <option value="price-high-low">
          Price: High to Low
        </option>
        <option value="rating">
          Highest Rated
        </option>
      </select>
    </div>
  );
};

export default SortSelect;