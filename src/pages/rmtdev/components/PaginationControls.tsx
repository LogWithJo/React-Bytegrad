import { ArrowLeftIcon, ArrowRightIcon } from "@radix-ui/react-icons";
import type { ReactNode } from "react";
import { RESULTS_COUNT_PER_PAGE } from "../lib/constants";
import { useAppInfo } from "../store/AppInfo.store";
import { useJobItemsList } from "../store/JobItemsList.store";

const PaginationButtonsInfo: { state: 0 | 1; arrow: ReactNode }[] = [
	{
		state: 0,
		arrow: <ArrowLeftIcon />,
	},
	{
		state: 1,
		arrow: <ArrowRightIcon />,
	},
];

export default function PaginationControls() {
	const { currentPage, changeCurrentPage } = useAppInfo();
	const jobItemsList = useJobItemsList((a) => a.jobItemsList);
	return (
		<section className="pagination">
			{PaginationButtonsInfo.map((buttonInfo) => {
				if (
					(currentPage === 1 && buttonInfo.state === 0) ||
					(currentPage ===
						Math.ceil(jobItemsList.length / RESULTS_COUNT_PER_PAGE) &&
						buttonInfo.state === 1)
				)
					return <div key={buttonInfo.state}></div>;
				return (
					<button
						key={buttonInfo.state}
						type="button"
						className="pagination__button"
						onClick={() => {
							changeCurrentPage(buttonInfo.state);
						}}
					>
						{buttonInfo.arrow}
						Page {buttonInfo.state === 1 ? currentPage + 1 : currentPage - 1}
					</button>
				);
			})}
		</section>
	);
}
