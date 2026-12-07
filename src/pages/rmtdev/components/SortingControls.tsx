import { SortingTypes } from "../lib/type";
import { useAppInfo } from "../store/AppInfo.store";

export default function SortingControls() {
	return (
		<section className="sorting">
			<i className="fa-solid fa-arrow-down-short-wide"></i>

			{Object.values(SortingTypes).map((type) => (
				<SortingButton type={type} key={type} />
			))}
		</section>
	);
}

function SortingButton({ type }: { type: SortingTypes }) {
	const { sortBy, toggleSortBy } = useAppInfo();
	return (
		<button
			type="button"
			onClick={() => {
				toggleSortBy(type);
			}}
			className={`sorting__button sorting__button--recent  ${sortBy === type ? "sorting__button--active" : ""}`}
		>
			{type.toUpperCase()}
		</button>
	);
}
