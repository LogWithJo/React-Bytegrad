import type { TJobInfo, TJobItems } from "../lib/type";
import { useAppInfo } from "../store/AppInfo.store";
import JobListItem from "./JobListItem";
import Spinner from "./Spinner";

interface Props {
	jobItems: TJobItems[] | TJobInfo[];
	isLoading: boolean;
}

export function JobList({ jobItems, isLoading }: Props) {
	const activeId = useAppInfo((a) => a.activeId);
	return (
		<ul className="job-list">
			{isLoading && <Spinner />}
			{!isLoading &&
				jobItems.map((job) => (
					<JobListItem
						key={job.id}
						job={job}
						isActive={Number(job.id) === Number(activeId)}
					/>
				))}
		</ul>
	);
}

export default JobList;
