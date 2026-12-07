import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { TJobItemsList } from "../lib/type";

export const useJobItemsList = create<TJobItemsList>()(
	devtools(
		persist(
			(set) => ({
				jobItemsList: [],
				isJobItemsListLoading: false,
				setIsJobItemsListLoading: (toggle) => {
					set({ isJobItemsListLoading: toggle });
				},
				setJobItemsList: (newJobItems) => {
					set({ jobItemsList: newJobItems });
				},
			}),
			{ name: "jobItemsList-storage" },
		),
	),
);
