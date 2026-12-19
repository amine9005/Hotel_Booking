import {
	bathsNumberOptions,
	bedNumberOptions,
	furnishingOptions,
	propertyType,
	sellOrRentOptions,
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

export const listingPlaceType = z.enum(propertyType, {
	message: "Place type must be one of the valid options",
});

export const listingSellOrRent = z.enum(sellOrRentOptions, {
	message: "Place type must be one of the valid options",
});
export const listingSellingPrice = z.coerce
	.number<number>()
	.int()
	.min(0)
	.nullable()
	.optional();
export const listingRentPerMonth = z.coerce
	.number<number>()
	.int()
	.min(0)
	.nullable()
	.optional();

export const listingParking = z.number().nullable();

export const listingArea = z.coerce.number<number>().int().min(0);
export const listingBuiltIn = z.date().nullable();
export const listingDescription = z
	.string()
	.max(1000, {
		message: "Description Is Too Long!, The Maximum Is 1000 Characters",
	})
	.nullable();
export const listingBedsNumber = z
	.enum(bedNumberOptions, {
		message: "Bed number must be one of the valid options",
	})
	.nullable();
export const listingBathsNumber = z
	.enum(bathsNumberOptions, {
		message: "Bath number must be one of the valid options",
	})
	.nullable();
export const listingFurnishing = z
	.enum(furnishingOptions, {
		message: "Furnishing must be one of the valid options",
	})
	.nullable();

export const listingAmenities = z.array(z.string()).nullable();
export const listingImages = z.array(z.string()).nullable();

export const listingImagesSchema = z.object({
	images: listingImages,
});

export type AddListingImagesSchemaType = z.infer<typeof listingImagesSchema>;

export type AddListingImagesFormType =
	UseFormReturn<AddListingImagesSchemaType>;

export const AddPropertyAddressSchema = z.object({
	lng: placeLngValidation,
	lat: placeLatValidation,
	placeAddress: placeAddressValidation,
});

export type AddPropertyAddressSchemaType = z.infer<
	typeof AddPropertyAddressSchema
>;

export type AddPropertyAddressFormType =
	UseFormReturn<AddPropertyAddressSchemaType>;

export const AddRequiredPropertyDetailsSchema = z.object({
	sellOrRent: listingSellOrRent,
	placeType: listingPlaceType,
	sellingPrice: listingSellingPrice,
	rentPerMonth: listingRentPerMonth,
	area: listingArea,
	bedsNumber: listingBedsNumber,
	bathsNumber: listingBathsNumber,
	furnishing: listingFurnishing,
	description: listingDescription,
});

export type AddRequiredPropertyDetailsSchemaType = z.infer<
	typeof AddRequiredPropertyDetailsSchema
>;

export type AddRequiredPropertyDetailsFormType =
	UseFormReturn<AddRequiredPropertyDetailsSchemaType>;

export const AddAdditionalPropertyDetailsSchema = z.object({
	parking: listingParking,
	builtIn: listingBuiltIn,
	amenities: listingAmenities,
});

export type AddAdditionalPropertyDetailsSchemaType = z.infer<
	typeof AddAdditionalPropertyDetailsSchema
>;

export type AddAdditionalPropertyDetailsFormType =
	UseFormReturn<AddAdditionalPropertyDetailsSchemaType>;

export const addPropertySchema = z.object({
	lng: placeLngValidation,
	lat: placeLatValidation,
	placeAddress: placeAddressValidation,
	placeType: z.enum(propertyType, {
		message: "Place type must be one of the valid options",
	}),

	sellOrRent: z.string(),
	sellingPrice: z.coerce.number<number>().int().min(0).nullable(),
	rentPerMonth: z.coerce.number<number>().int().min(0).nullable(),

	parking: z.number().nullable(),
	area: z.number().nullable(),
	builtIn: z.date().nullable(),
	description: z
		.string()
		.max(1000, {
			message: "Description Is Too Long!, The Maximum Is 1000 Characters",
		})
		.nullable(),
	bedsNumber: z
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

export type addPropertySchemaType = z.infer<typeof addPropertySchema>;

export type AddPropertyFormType = UseFormReturn<addPropertySchemaType>;
