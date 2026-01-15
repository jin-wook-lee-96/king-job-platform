export interface Job {
    id: string; // generated ID
    region: string;
    jobType: string;
    title: string;
    facilityName: string;
    experience: string;
    link: string;
    detailFacilityName: string;
    detailAddress: string;
    detailPhone: string;
    bodyContent: string;
    email: string;
    timestamp?: string;
}

export interface FilterState {
    region: string[];
    jobType: string[];
    searchQuery: string;
}
