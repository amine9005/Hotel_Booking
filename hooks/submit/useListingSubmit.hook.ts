import { usePropertyStore } from "@/store/listing.store";
import { AddListingSchemaType } from "@/validations/places.zod";
import { useCallback, useState } from "react";
import { SubmitHandler } from "react-hook-form";

export function useListingAddressSubmit(nextStep: () => void) {
	// const setPlaceName = usePropertyStore((state) => state.setPlaceName);
	// console.log("here here");
	const [loading, setLoading] = useState(false);

	const setPlaceAddress = usePropertyStore((state) => state.setPlaceAddress);
	const setLat = usePropertyStore((state) => state.setLat);
	const setLng = usePropertyStore((state) => state.setLng);
	const onSubmit: SubmitHandler<AddListingSchemaType> = useCallback(
		async (data) => {
			// console.log("data ", data);

			// setPlaceName(data.placeName);
			setPlaceAddress(data.placeAddress);
			setLat(data.lat);
			setLng(data.lng);
			nextStep();
			setLoading(true);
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
	return { onSubmit, loading };
}

// export function useListingDetailsSubmit(nextStep: () => void) {
// 	// const setPlaceName = usePropertyStore((state) => state.setPlaceName);
// 	const setPlaceAddress = usePropertyStore((state) => state.setPlaceAddress);
// 	const setLat = usePropertyStore((state) => state.setLat);
// 	const setLng = usePropertyStore((state) => state.setLng);

// 	const onSubmit: SubmitHandler<AddListingSchemaType> = useCallback(
// 		async (data) => {
// 			// setPlaceName(data.placeName);
// 			console.log("data ", data);
// 			setPlaceAddress(data.placeAddress);
// 			setLat(data.lat);
// 			setLng(data.lng);
// 			nextStep();
// 		},

// 		[
// 			nextStep,
// 			//  setPlaceName,
// 			setPlaceAddress,
// 			setLat,
// 			setLng,
// 		],
// 	);

// 	return { onSubmit };
// }
