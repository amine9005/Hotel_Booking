import { create } from "zustand";

type propertyState = {
	// placeName: string | null;
	placeType: string | null;
	lat: number | null | undefined;
	lng: number | null | undefined;
	placeAddress: string | null;
	bedNumber: string | null;
	bathsNumber: string | null;
	furnishing: string | null;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	searchResult: any | null;
	// setPlaceName: (name: string | null) => void;
	setLat: (name: number | null) => void;
	setLng: (name: number | null) => void;
	setPlaceAddress: (name: string | null) => void;
	setPlaceType: (name: string | null) => void;
	setBedNumber: (name: string | null) => void;
	setFurnishing: (name: string | null) => void;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	setSearchResult: (name: any | null) => void;
};

export const usePropertyStore = create<propertyState>((set) => ({
	// placeName: "",
	placeType: "",
	lat: null,
	lng: null,
	placeAddress: "",
	bedNumber: null,
	bathsNumber: null,
	furnishing: null,
	searchResult: null,
	// setPlaceName: (placeName) => set({ placeName }),
	setLat: (lat) => set({ lat }),
	setLng: (lng) => set({ lng }),
	setPlaceAddress: (placeAddress) => set({ placeAddress }),
	setPlaceType: (placeType) => set({ placeType }),
	setBedNumber: (bedNumber) => set({ bedNumber }),
	setFurnishing: (furnishing) => set({ furnishing }),
	setSearchResult: (searchResult) => set({ searchResult }),
}));
