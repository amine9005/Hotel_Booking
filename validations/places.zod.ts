import {
	bathsNumberOptions,
	bedNumberOptions,
	furnishingOptions,
	propertyType,
} from "@/types/property.types";
import { UseFormReturn } from "react-hook-form";
import { z } from "zod";

export const placeNameValidation = z.string().min(3, { message: "" });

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
