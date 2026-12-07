import { create } from "zustand";

type propertyState = {
	// placeName: string | null;
	placeType: string | null;
	sellOrRent: string | null;
	parking: number | null;
	lotSize: number | null;
	sellingPrice: number | null;
	area: number | null;
	builtIn: Date | null;
	lat: number | null | undefined;
	lng: number | null | undefined;
	placeAddress: string | null;
	description: string | null;
	bedsNumber: string | null;
	bathsNumber: string | null;
	furnishing: string | null;
	amenities: string[] | null;
	rentPerMonth: number | null;
	images: string[] | null;
	// setPlaceName: (name: string | null) => void;
	setLat: (name: number | null) => void;
	setLng: (name: number | null) => void;
	setParking: (value: number | null) => void;
	setImages: (value: string[] | null) => void;
	setSellingPrice: (value: number | null) => void;
	setLotSize: (value: number | null) => void;
	setArea: (value: number | null) => void;
	setRentPerMonth: (value: number | null) => void;
	setPlaceAddress: (name: string | null) => void;
	setBuiltIn: (name: Date | null) => void;
	setsellOrRent: (value: string | null) => void;
	setDescription: (value: string | null) => void;
	setPlaceType: (name: string | null) => void;
	setBedsNumber: (name: string | null) => void;
	setBathsNumber: (name: string | null) => void;
	setFurnishing: (name: string | null) => void;
	setAmenities: (amenities: string[] | null) => void;
};

export const usePropertyStore = create<propertyState>((set) => ({
	// placeName: "",
	placeType: "",
	sellOrRent: "",
	description: "",
	amenities: null,
	images: null,
	rentPerMonth: null,
	parking: null,
	sellingPrice: null,
	area: null,
	lotSize: null,
	builtIn: null,
	lat: null,
	lng: null,
	placeAddress: "",
	bedsNumber: null,
	bathsNumber: null,
	furnishing: null,
	// setPlaceName: (placeName) => set({ placeName }),
	setsellOrRent: (sellOrRent) => set({ sellOrRent }),
	setAmenities: (amenities) => set({ amenities }),
	setDescription: (description) => set({ description }),
	setImages: (images) => set({ images }),
	setParking: (parking) => set({ parking }),
	setArea: (area) => set({ area }),
	setRentPerMonth: (rentPerMonth) => set({ rentPerMonth }),
	setSellingPrice: (sellingPrice) => set({ sellingPrice }),
	setLotSize: (lotSize) => set({ lotSize }),
	setBuiltIn: (builtIn) => set({ builtIn }),
	setLat: (lat) => set({ lat }),
	setLng: (lng) => set({ lng }),
	setPlaceAddress: (placeAddress) => set({ placeAddress }),
	setPlaceType: (placeType) => set({ placeType }),
	setBedsNumber: (bedsNumber) => set({ bedsNumber }),
	setBathsNumber: (bathsNumber) => set({ bathsNumber }),
	setFurnishing: (furnishing) => set({ furnishing }),
}));
