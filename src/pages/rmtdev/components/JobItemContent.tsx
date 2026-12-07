import { useJobItem } from "../lib/hooks";
import type { TJobInfo } from "../lib/type";
import BookmarkIcon from "./BookmarkIcon";
import Spinner from "./Spinner";
import { useAppInfo } from "../store/AppInfo.store";

export default function JobItemContent() {
	const activeId = useAppInfo((state) => state.activeId);
	const { job, isLoading } = useJobItem(activeId);
	return (
		<>
			{isLoading ? (
				<section className="job-details">
					<div>
						<Spinner />
					</div>
				</section>
			) : !job ? (
				<EmptyJobContent />
			) : (
				<section className="job-details">
					<ShowInfo job={job} />
				</section>
			)}
		</>
	);
}

function EmptyJobContent() {
	return (
		<section className="job-details">
			<div>
				<div className="job-details__start-view">
					<p>What are you looking for?</p>
					<p>
						Start by searching for any technology your ideal job is working with
					</p>
				</div>
			</div>
		</section>
	);
}

function ShowInfo({ job }: { job: TJobInfo }) {
	return (
		<div>
			<img src={job.coverImgURL} alt="#" />

			<a
				className="apply-btn"
				href="https://fictional9thtechwebsite.com/"
				rel="noopener"
				target="_blank"
			>
				Apply
			</a>

			<section className="job-info">
				<div className="job-info__left">
					<div className="job-info__badge">{job.badgeLetters}</div>
					<div className="job-info__below-badge">
						<time className="job-info__time">{job.daysAgo}d</time>

						<BookmarkIcon id={Number(job.id)} />
					</div>
				</div>

				<div className="job-info__right">
					<h2 className="second-heading">{job.title}</h2>
					<p className="job-info__company">{job.company}</p>
					<p className="job-info__description">{job.description}</p>
					<div className="job-info__extras">
						<p className="job-info__extra">
							<i className="fa-solid fa-clock job-info__extra-icon"></i>
							{job.duration}
						</p>
						<p className="job-info__extra">
							<i className="fa-solid fa-money-bill job-info__extra-icon"></i>
							{job.salary}+
						</p>
						<p className="job-info__extra">
							<i className="fa-solid fa-location-dot job-info__extra-icon"></i>{" "}
							Global
						</p>
					</div>
				</div>
			</section>

			<div className="job-details__other">
				<section className="qualifications">
					<div className="qualifications__left">
						<h4 className="fourth-heading">Qualifications</h4>
						<p className="qualifications__sub-text">
							Other qualifications may apply
						</p>
					</div>
					<ul className="qualifications__list">
						{job.qualifications.map((qual) => (
							<li className="qualifications__item" key={qual}>
								{qual}
							</li>
						))}
					</ul>
				</section>

				<section className="reviews">
					<div className="reviews__left">
						<h4 className="fourth-heading">Company reviews</h4>
						<p className="reviews__sub-text">Recent things people are saying</p>
					</div>
					<ul className="reviews__list">
						{job.reviews.map((review) => (
							<li className="reviews__item" key={review}>
								{review}
							</li>
						))}
					</ul>
				</section>
			</div>

			<footer className="job-details__footer">
				<p className="job-details__footer-text">
					If possible, please reference that you found the job on
					<span className="u-bold">{job.company}</span>, we would really
					appreciate it!
				</p>
			</footer>
		</div>
	);
}
