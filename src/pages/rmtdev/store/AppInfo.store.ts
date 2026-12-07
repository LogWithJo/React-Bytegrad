import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { CURRENT_PAGE_START } from "../lib/constants";
import type { TAppInfo } from "../lib/type";

export const useAppInfo = create<TAppInfo>()(
	devtools(
		persist(
			(set) => ({
				searchText: "",
				activeId: 1,
				currentPage: CURRENT_PAGE_START,
				sortBy: "relevant",
				bookMarksIds: [],
				toggleBookMarksIds: (id) => {
					set((state) => {
						return {
							bookMarksIds: state.bookMarksIds.includes(id)
								? state.bookMarksIds.filter((currentId) => currentId !== id)
								: [...state.bookMarksIds, id],
						};
					});
				},
				toggleSortBy: (newSortBy) => {
					set({ sortBy: newSortBy, currentPage: CURRENT_PAGE_START });
				},
				changeCurrentPage: (state) => {
					set((prev) => ({
						currentPage:
							state === 1
								? prev.currentPage + 1
								: state === 0
									? prev.currentPage - 1
									: 0,
					}));
				},
				setSearchText: (newText) => {
					set({ searchText: newText });
				},
				setActiveId: (newId) => {
					set({ activeId: newId });
				},
			}),
			{ name: "Jobitems-Storage" },
		),
	),
);
