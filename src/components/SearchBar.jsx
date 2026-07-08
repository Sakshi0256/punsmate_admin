import { Search } from "lucide-react";

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="relative w-full md:w-80">
      <Search
        size={18}
        className="absolute left-4 top-3.5 text-gray-500"
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search doctor..."
        className="w-full bg-[#161616] border border-[#2A2A2A] rounded-xl pl-11 pr-4 py-3 text-white outline-none focus:border-[#D62828]"
      />
    </div>
  );
};

export default SearchBar;