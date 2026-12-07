import { useJobItem } from "../lib/hooks";
import { useAppInfo } from "../store/AppInfo.store";
import JobList from "./JobList";

export default function BookmarksPopover() {
  const bookMarks = useAppInfo(a => a.bookMarksIds)
  return <div className="bookmarks-popover">
    {bookMarks.map(bookMark => {
      const {job, isLoading} = useJobItem(bookMark)
      return <JobList isLoading={isLoading} jobItems={job} key={bookMark} />
})}
  </div>;
}
