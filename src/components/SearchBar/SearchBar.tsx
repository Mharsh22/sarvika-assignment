interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({
  value,
  onChange,
}: SearchBarProps) => {
  return (
    <div>
      <label
        htmlFor="search"
        className="mb-2 block text-sm font-medium"
      >
        Search Products
      </label>

      <input
        id="search"
        type="text"
        value={value}
        placeholder="Search by product name..."
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
      />
    </div>
  );
};

export default SearchBar;