import { Label, SearchField } from "@heroui/react";

export function SearchBar() {
  return (
    <SearchField name="search">
      <SearchField.Group className="w-full sm:w-[400px]">
        <SearchField.SearchIcon />
        <SearchField.Input placeholder="Search for a city..." />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}
