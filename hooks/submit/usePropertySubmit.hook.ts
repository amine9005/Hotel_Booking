import { usePropertyStore } from "@/store/property.store";
import {
	AddListingImagesSchemaType,
	AddPropertyAddressSchemaType,
	AddRequiredPropertyDetailsSchemaType,
} from "@/validations/places.zod";
import { useCallback, useState } from "react";
import { SubmitHandler } from "react-hook-form";

export function usePropertyAddressSubmit(nextStep: () => void) {
	// const setPlaceName = usePropertyStore((state) => state.setPlaceName);
	// console.log("here here");
	const [loading, setLoading] = useState(false);

	const setPlaceAddress = usePropertyStore((state) => state.setPlaceAddress);
	const setLat = usePropertyStore((state) => state.setLat);
	const setLng = usePropertyStore((state) => state.setLng);
	const onSubmit: SubmitHandler<AddPropertyAddressSchemaType> = useCallback(
		async (data) => {
			console.log("data ", data);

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

export function usePropertyImagesSubmit(nextStep: () => void) {
	const setImages = usePropertyStore((state) => state.setImages);
	const onSubmit: SubmitHandler<AddListingImagesSchemaType> = useCallback(
		async (data) => {
			setImages(data.images);
			nextStep();
		},

		[nextStep, setImages],
	);

	return { onSubmit };
}

export function useRequiredPropertyDetailsSubmit(nextStep: () => void) {
	// const setPlaceName = usePropertyStore((state) => state.setPlaceName);
	const setPlaceType = usePropertyStore((state) => state.setPlaceType);
	const setSellOrRent = usePropertyStore((state) => state.setSellOrRent);
	const setSellingPrice = usePropertyStore((state) => state.setSellingPrice);
	const setRentPerMonth = usePropertyStore((state) => state.setRentPerMonth);
	const setArea = usePropertyStore((state) => state.setArea);
	const setBedsNumber = usePropertyStore((state) => state.setBedsNumber);
	const setBathsNumber = usePropertyStore((state) => state.setBathsNumber);
	const setFurnishing = usePropertyStore((state) => state.setFurnishing);
	const setDescription = usePropertyStore((state) => state.setDescription);
	const onSubmit: SubmitHandler<AddRequiredPropertyDetailsSchemaType> =
		useCallback(
			async (data) => {
				// setPlaceName(data.placeName);
				console.log("data ", data);
				setPlaceType(data.placeType);
				setSellOrRent(data.sellOrRent);
				setSellingPrice(data.sellingPrice!);
				setRentPerMonth(data.rentPerMonth!);
				setArea(data.area);
				setBedsNumber(data.bedsNumber);
				setBathsNumber(data.bathsNumber);
				setFurnishing(data.furnishing);
				setDescription(data.description);
				nextStep();
			},

			[
				nextStep,
				setArea,
				setBathsNumber,
				setBedsNumber,
				setDescription,
				setFurnishing,
				setPlaceType,
				setRentPerMonth,
				setSellOrRent,
				setSellingPrice,
			],
		);

	return { onSubmit };
}
