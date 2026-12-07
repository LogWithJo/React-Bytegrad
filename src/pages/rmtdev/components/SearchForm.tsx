import { useEffect, useRef, useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { useAppInfo } from "../store/AppInfo.store";

export default function SearchForm() {
	const input = useRef<HTMLInputElement>(null);
	const setSearchText = useAppInfo((a) => a.setSearchText);
	const [searchText, setSearchTextLocal] = useState("");

	const debouncedSetSearchText = useDebouncedCallback((value: string) => {
		setSearchText(value);
	}, 500);

	useEffect(() => {
		input.current?.focus();
	}, []);
	return (
		<form action="#" className="search" onSubmit={(e) => e.preventDefault()}>
			<button type="submit">
				<i className="fa-solid fa-magnifying-glass"></i>
			</button>

			<input
				value={searchText}
				onChange={(e) => {
					const value = e.target.value;

					setSearchTextLocal(value);
					debouncedSetSearchText(value);
				}}
				spellCheck="false"
				ref={input}
				type="text"
				required
				placeholder="Find remote developer jobs..."
			/>
		</form>
	);
}
