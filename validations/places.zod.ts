import {
	bathsNumberOptions,
	bedNumberOptions,
	furnishingOptions,
	propertyType,
} from "@/types/property.types";
import { UseFormReturn } from "react-hook-form";
import { z } from "zod";

export const placeNameValidation = z.string().min(3, { message: "" });

export const placeLngValidation = z.number({ message: "" }).nullable();
export const placeLatValidation = z.number({ message: "" }).nullable();
export const placeAddressValidation = z.string().min(3, { message: "" });

export const placeTypeValidation = z.enum(propertyType, {
	message: "",
});

export const lowPriceValidation = z.coerce
	.number<number>({ message: "" })
	.int()
	.min(0, { message: "" })
	.optional();

export const highPriceValidation = z.coerce
	.number<number>({ message: "" })
	.int()
	.min(0, { message: "" })
	.optional();

export const bedNumberValidation = z
	.enum(bedNumberOptions, {
		message: "",
	})
	.optional();

export const bathsNumberValidation = z
	.enum(bathsNumberOptions, {
		message: "",
	})
	.optional();

export const furnishingValidation = z
	.enum(furnishingOptions, {
		message: "",
	})
	.optional();

export const findPlaceSchema = z
	.object({
		placeName: placeNameValidation,
		placeType: placeTypeValidation,
		lowPrice: lowPriceValidation,
		highPrice: highPriceValidation,
		lng: placeLngValidation,
		lat: placeLatValidation,
		placeAddress: placeAddressValidation,
		bedNumber: bedNumberValidation,
		bathNumber: bathsNumberValidation,
		furnishing: furnishingValidation,
	})
	.superRefine(({ lowPrice, highPrice }, ctx) => {
		if (lowPrice && highPrice && highPrice <= lowPrice) {
			ctx.addIssue({
				code: "custom",
				message: "",
				path: ["lowPrice"],
			});
		}
	});

export type FindPlaceSchemaType = z.infer<typeof findPlaceSchema>;

export type FindPlaceFormType = UseFormReturn<FindPlaceSchemaType>;

export const addListingSchema = z.object({
	lng: placeLngValidation,
	lat: placeLatValidation,
	placeAddress: placeAddressValidation,
	placeType: z.enum(propertyType, {
		message: "Place type must be one of the valid options",
	}),

	saleOrRent: z.string(),
	sellingPrice: z.coerce.number<number>().int().min(0).nullable(),
	rentPerMonth: z.coerce.number<number>().int().min(0).nullable(),

	parking: z.number().nullable(),
	lotSize: z.number().nullable(),

	area: z.number().nullable(),
	builtIn: z.date().nullable(),
	description: z.string().nullable(),
	bedNumber: z
		.enum(bedNumberOptions, {
			message: "Bed number must be one of the valid options",
		})
		.nullable(),
	bathsNumber: z
		.enum(bathsNumberOptions, {
			message: "Bath number must be one of the valid options",
		})
		.nullable(),
	furnishing: z
		.enum(furnishingOptions, {
			message: "Furnishing must be one of the valid options",
		})
		.nullable(),

	amenities: z.array(z.string()).nullable(),
	images: z.array(z.string()).nullable(),
});

export type AddListingSchemaType = z.infer<typeof addListingSchema>;

export type AddListingFormType = UseFormReturn<AddListingSchemaType>;
