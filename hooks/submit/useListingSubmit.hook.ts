import { usePropertyStore } from "@/store/listing.store";
import { AddListingSchemaType } from "@/validations/places.zod";
import { useCallback } from "react";
import { SubmitHandler } from "react-hook-form";

export function useListingAddressSubmit(nextStep: () => void) {
	// const setPlaceName = usePropertyStore((state) => state.setPlaceName);
	const setPlaceAddress = usePropertyStore((state) => state.setPlaceAddress);
	const setLat = usePropertyStore((state) => state.setLat);
	const setLng = usePropertyStore((state) => state.setLng);

	const onSubmit: SubmitHandler<AddListingSchemaType> = useCallback(
		async (data) => {
			// setPlaceName(data.placeName);
			setPlaceAddress(data.placeAddress);
			setLat(data.lat);
			setLng(data.lng);
			nextStep();
			// console.log("data ", data);
		},

		[
			nextStep,
			//  setPlaceName,
			setPlaceAddress,
			setLat,
			setLng,
		],
	);

	return { onSubmit };
}

export function useListingDetailsSubmit(nextStep: () => void) {
	// const setPlaceName = usePropertyStore((state) => state.setPlaceName);
	const setPlaceAddress = usePropertyStore((state) => state.setPlaceAddress);
	const setLat = usePropertyStore((state) => state.setLat);
	const setLng = usePropertyStore((state) => state.setLng);

	const onSubmit: SubmitHandler<AddListingSchemaType> = useCallback(
		async (data) => {
			// setPlaceName(data.placeName);
			console.log("data ", data);
			setPlaceAddress(data.placeAddress);
			setLat(data.lat);
			setLng(data.lng);
			nextStep();
		},

		[
			nextStep,
			//  setPlaceName,
			setPlaceAddress,
			setLat,
			setLng,
		],
	);

	return { onSubmit };
}
