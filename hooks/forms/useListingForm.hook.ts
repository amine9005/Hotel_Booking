import { usePropertyStore } from "@/store/listing.store";
import {
	addListingSchema,
	AddListingSchemaType,
} from "@/validations/places.zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export const useListingAddressForm = () => {
	// const placeName = usePropertyStore((state) => state.placeName);
	const placeAddress = usePropertyStore((state) => state.placeAddress);
	const lat = usePropertyStore((state) => state.lat);
	const lng = usePropertyStore((state) => state.lng);
	const form = useForm<AddListingSchemaType>({
		resolver: zodResolver(addListingSchema),
		defaultValues: {
			// placeName: placeName ? placeName : "",
			placeAddress: placeAddress ? placeAddress : "",
			lat: lat ? lat : undefined,
			lng: lng ? lng : undefined,
		},
	});

	return form;
};

export const useListingDetailsForm = () => {
	// const placeName = usePropertyStore((state) => state.placeName);
	const placeAddress = usePropertyStore((state) => state.placeAddress);
	const lat = usePropertyStore((state) => state.lat);
	const lng = usePropertyStore((state) => state.lng);
	const form = useForm<AddListingSchemaType>({
		resolver: zodResolver(addListingSchema),
		defaultValues: {
			// placeName: placeName ? placeName : "",
			placeAddress: placeAddress ? placeAddress : "",
			lat: lat ? lat : undefined,
			lng: lng ? lng : undefined,
		},
	});

	return form;
};
