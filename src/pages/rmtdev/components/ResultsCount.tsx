import { useJobItemsList } from "../store/JobItemsList.store";

export default function ResultsCount() {
	const jobItems = useJobItemsList((a) => a.jobItemsList);
	const numberOfJobs: number = jobItems.length;
	return (
		<p className="count">
			<span className="u-bold">{numberOfJobs}</span> results
		</p>
	);
}
