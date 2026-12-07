export interface TJobItems {
	badgeLetters: string;
	company: string;
	daysAgo: string;
	id: string;
	relevanceScore: string;
	title: string;
}


export interface TJobItemsList {
	jobItemsList: TJobItems[];
	isJobItemsListLoading: boolean;
	setIsJobItemsListLoading: (toggle: boolean) => void;
	setJobItemsList: (newJobItems: TJobItems[]) => void;
}

export interface TJobItemContent {
	jobItemContent: TJobInfo | null;
	isJobContentLoading: boolean;
	setJobItemContent: (newData: TJobInfo) => void;
	setIsJobContentLoading: (toggle: boolean) => void;
}
export interface TAppInfo {
	activeId: number;
	searchText: string;
	currentPage: number;
	sortBy: SortingTypes;
	bookMarksIds: number[];
	toggleBookMarksIds: (id: number) => void;
	toggleSortBy: (newSortBy: SortingTypes) => void;
	changeCurrentPage: (state: 0 | 1) => void;
	setSearchText: (newText: string) => void;
	setActiveId: (newId: number) => void;
}

export type TJobInfo = TJobItems & {
	description: string;
	qualifications: string[];
	reviews: string[];
	duration: string;
	salary: string;
	location: string;
	coverImgURL: string;
	companyURL: string;
};

export interface TJobItem {
	public: boolean;
	jobItem: TJobInfo;
}

export interface TJobItemsFetch {
	public: boolean;
	sorted: boolean;
	jobItems: TJobItems[];
}

export const SortingTypes = {
	recent: "recent",
	relevant: "relevant",
} as const;

export type SortingTypes = (typeof SortingTypes)[keyof typeof SortingTypes];
