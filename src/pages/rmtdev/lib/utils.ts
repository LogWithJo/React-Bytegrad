import { BASE_API_URL } from "./constants";
import type { TJobItem, TJobItemsFetch } from "./type";

export async function getJobItems(searchText: string) {
	const res = await fetch(`${BASE_API_URL}?search=${searchText}`);
	const data: TJobItemsFetch = await res.json();
	return data.jobItems;
}

export async function getJobItem(activeId: number) {
	const res = await fetch(`${BASE_API_URL}/${activeId}`);
	const data: TJobItem = await res.json();
	return data;
}
