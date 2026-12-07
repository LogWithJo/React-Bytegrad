import { BookmarkFilledIcon } from "@radix-ui/react-icons";
import { useAppInfo } from "../store/AppInfo.store";

export default function BookmarkIcon({ id }: { id: number }) {
	const { bookMarksIds, toggleBookMarksIds } = useAppInfo();
	return (
		<button
			type="button"
			onClick={(e) => {
				toggleBookMarksIds(id);
				e.preventDefault();
				e.stopPropagation();
			}}
			className="bookmark-btn"
		>
			<BookmarkFilledIcon
				className={bookMarksIds.includes(id) ? "filled" : ""}
			/>
		</button>
	);
}
