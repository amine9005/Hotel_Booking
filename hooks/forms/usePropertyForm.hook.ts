import { usePropertyStore } from "@/store/property.store";
import {
	AddListingImagesSchemaType,
	AddPropertyAddressSchema,
	AddPropertyAddressSchemaType,
	AddRequiredPropertyDetailsSchema,
	AddRequiredPropertyDetailsSchemaType,
	listingImagesSchema,
} from "@/validations/places.zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export const usePropertyAddressForm = () => {
	// const placeName = usePropertyStore((state) => state.placeName);
	const placeAddress = usePropertyStore((state) => state.placeAddress);
	// console.log("Address: ", placeAddress);
	const lat = usePropertyStore((state) => state.lat);
	const lng = usePropertyStore((state) => state.lng);
	const form = useForm<AddPropertyAddressSchemaType>({
		resolver: zodResolver(AddPropertyAddressSchema),
		defaultValues: {
			// placeName: placeName ? placeName : "",
			placeAddress: placeAddress ? placeAddress : "",
			lat: lat ? lat : undefined,
			lng: lng ? lng : undefined,
		},
	});

	return form;
};

export const useRequiredPropertyDetailsForm = () => {
	// const placeName = usePropertyStore((state) => state.placeName);
	const placeType = usePropertyStore((state) => state.placeType);
	const sellOrRent = usePropertyStore((state) => state.sellOrRent);
	const sellingPrice = usePropertyStore((state) => state.sellingPrice);
	const rentPerMonth = usePropertyStore((state) => state.rentPerMonth);
	const area = usePropertyStore((state) => state.area);
	const bedsNumber = usePropertyStore((state) => state.bedsNumber);
	const bathsNumber = usePropertyStore((state) => state.bathsNumber);
	const furnishing = usePropertyStore((state) => state.furnishing);
	const description = usePropertyStore((state) => state.description);
	const form = useForm<AddRequiredPropertyDetailsSchemaType>({
		resolver: zodResolver(AddRequiredPropertyDetailsSchema),
		defaultValues: {
			placeType: placeType ? placeType : "",
			sellOrRent: sellOrRent ? sellOrRent : "",
			sellingPrice: sellingPrice ? sellingPrice : undefined,
			rentPerMonth: rentPerMonth ? rentPerMonth : undefined,
			bedsNumber: bedsNumber ? bedsNumber : undefined,
			bathsNumber: bathsNumber ? bathsNumber : undefined,
			furnishing: furnishing ? furnishing : undefined,
			description: description ? description : undefined,
			area: area ? area : undefined,
		},
	});

	return form;
};

export const useProjectImagesForm = () => {
	const propertyImages = usePropertyStore((state) => state.images);
	const form = useForm<AddListingImagesSchemaType>({
		resolver: zodResolver(listingImagesSchema),
		defaultValues: {
			images: propertyImages ? propertyImages : [],
		},
	});

	return form;
};

export const useAdditionalPropertyDetailsForm = () => {
	// const placeName = usePropertyStore((state) => state.placeName);
	const placeType = usePropertyStore((state) => state.placeType);
	const sellOrRent = usePropertyStore((state) => state.sellOrRent);
	const sellingPrice = usePropertyStore((state) => state.sellingPrice);
	const rentPerMonth = usePropertyStore((state) => state.rentPerMonth);
	const area = usePropertyStore((state) => state.area);
	const bedsNumber = usePropertyStore((state) => state.bedsNumber);
	const bathsNumber = usePropertyStore((state) => state.bathsNumber);
	const furnishing = usePropertyStore((state) => state.furnishing);
	const description = usePropertyStore((state) => state.description);
	const form = useForm<AddRequiredPropertyDetailsSchemaType>({
		resolver: zodResolver(AddRequiredPropertyDetailsSchema),
		defaultValues: {
			placeType: placeType ? placeType : "",
			sellOrRent: sellOrRent ? sellOrRent : "",
			sellingPrice: sellingPrice ? sellingPrice : undefined,
			rentPerMonth: rentPerMonth ? rentPerMonth : undefined,
			bedsNumber: bedsNumber ? bedsNumber : undefined,
			bathsNumber: bathsNumber ? bathsNumber : undefined,
			furnishing: furnishing ? furnishing : undefined,
			description: description ? description : undefined,
			area: area ? area : undefined,
		},
	});

	return form;
};
