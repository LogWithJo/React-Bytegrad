import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useAppInfo } from "../store/AppInfo.store";
import { RESULTS_COUNT_PER_PAGE } from "./constants";
import { SortingTypes, type TJobItems } from "./type";
import { getJobItem, getJobItems } from "./utils";

export function useJobItems() {
	const searchText = useAppInfo((a) => a.searchText);
	const { sortBy, currentPage } = useAppInfo();

	// Fetch data

	const { data, isInitialLoading } = useQuery(
		["jobitems-list", searchText],
		() =>
			searchText || !searchText.includes("@") ? getJobItems(searchText) : null,
		{
			staleTime: 1000 * 60 * 60,
			refetchOnWindowFocus: false,
			retry: false,
			enabled: Boolean(searchText),
			onError: (error) =>
				toast.error(
					error instanceof Error
						? error.message
						: typeof error === "string"
							? error
							: "An error occured.",
				),
		},
	);

	// sort data

	const jobItemsSorted: TJobItems[] =
		data?.sort((a, b) => {
			if (sortBy === SortingTypes.relevant) {
				return Number(b.relevanceScore) - Number(a.relevanceScore);
			} else if (sortBy === SortingTypes.recent) {
				return Number(a.daysAgo) - Number(b.daysAgo);
			}
			return 0;
		}) || [];
	const jobItemsSliced: TJobItems[] = jobItemsSorted.slice(
		(currentPage - 1) * RESULTS_COUNT_PER_PAGE,
		currentPage * RESULTS_COUNT_PER_PAGE,
	);

	return { jobItems: jobItemsSliced, isLoading: isInitialLoading };
}

export function useJobItem(activeId: number) {
	const { data, isInitialLoading: isLoading } = useQuery(
		["job-item", activeId],
		() => (activeId ? getJobItem(activeId) : null),
		{
			staleTime: 1000 * 60 * 60,
			refetchOnWindowFocus: false,
			retry: false,
			enabled: Boolean(activeId),
			onError: () => {},
		},
	);
	return { job: data?.jobItem, isLoading };
}

export function useActiveId() {
	const setActiveId = useAppInfo((a) => a.setActiveId);
	useEffect(() => {
		const controller = new AbortController();
		const handleHash = () => {
			const hash = window.location.hash;
			const jobId = hash.includes("#")
				? hash.slice(hash.lastIndexOf("#") + 1)
				: "";
			const parsedId = Number(jobId);
			if (Number.isFinite(parsedId) && parsedId > 0) setActiveId(parsedId);
		};
		handleHash();
		window.addEventListener("hashchange", handleHash, {
			signal: controller.signal,
		});
		return () => {
			controller.abort();
		};
	}, [setActiveId]);
}
