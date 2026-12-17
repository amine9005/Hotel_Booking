"use client";
import { FieldGroup } from "@/components/ui/atoms/field/field";
import { Controller } from "react-hook-form";
import { SyntheticEvent } from "react";
import { AddRequiredPropertyDetailsFormType } from "@/validations/places.zod";
import {
	listingBathsNumberOptionsValues,
	listingBedNumberOptionsValues,
	listingFurnishingOptionsValues,
	listingPropertyTypeValues,
	listingSellOrRentValues,
} from "@/types/property.types";
import NativeSelectField from "@/components/ui/atoms/native-select-field/NativeSelectField.atom";
import InputField from "@/components/ui/molecules/input-field/InputField.molecule";
import TextareaField from "@/components/ui/molecules/textarea-field/TextareaField.molecule";

interface Props {
	form: AddRequiredPropertyDetailsFormType;
	handle_submit: (formEvent: SyntheticEvent) => void;
	formName: string;
}

const AddAdditionPropertyDetailsContent = ({
	form,
	formName,
	handle_submit,
}: Props) => {
	const propertiesTypeInputValues = {
		name: `propertyType`,
		labelTitle: "Property Type",
		options: listingPropertyTypeValues,
		placeholder: "Select Property Type",
		form: form,
	};

	const bedsNumberInputValues = {
		name: `bedNumber`,
		labelTitle: "Number of Bedrooms",
		options: listingBedNumberOptionsValues,
		placeholder: "Select Number of Bedrooms",
		form: form,
	};

	const bathsNumberInputValues = {
		name: `bathNumber`,
		labelTitle: "Number of Baths",
		options: listingBathsNumberOptionsValues,
		placeholder: "Select Number of Baths",
		form: form,
	};

	const furnishingInputValues = {
		name: `furnishing`,
		labelTitle: "Furnishing",
		options: listingFurnishingOptionsValues,
		placeholder: "Select Furnishing",
		form: form,
	};

	const sellOrRentInputValues = {
		name: `sellOrRent`,
		labelTitle: "Sell Or Rent",
		options: listingSellOrRentValues,
		placeholder: "Select Option",
		form: form,
	};

	const rentPerMonthInputValues = {
		name: "rentPerMonth",
		labelTitle: "Rent Per Month",
		type: "number",
		placeholder: "Cost To Rent The Property For A Month",
		autoComplete: "off",
	};

	const sellingPriceInputValues = {
		name: "sellingPrice",
		labelTitle: "Selling Price",
		type: "number",
		placeholder: "For How Much Are You Selling ?",
		autoComplete: "off",
	};

	const areaInputValues = {
		name: "area",
		labelTitle: "Property Area In Square Meter",
		type: "number",
		placeholder: "1500",
		autoComplete: "off",
	};

	const descriptionInputValues = {
		name: "description",
		labelTitle: "Description",
		placeholder: "The Property is...",
		autoComplete: "off",
		charLimits: 1000,
	};

	return (
		<form className="w-full" id={formName} onSubmit={handle_submit}>
			<FieldGroup className="w-full">
				<div className="w-full justify-center items-center flex-col space-y-6">
					<div className="w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-4">
						<Controller
							name="sellOrRent"
							control={form.control}
							render={({ field, fieldState }) => (
								<NativeSelectField
									field={field}
									fieldState={fieldState}
									item={sellOrRentInputValues}
									onSelectChange={(e) => {
										form.setValue("sellOrRent", e);
										console.log("selling or renting: ", e);
									}}
								/>
							)}
						/>

						{(form.watch("sellOrRent") === "Rent" ||
							form.watch("sellOrRent") === "Rent/Sell") && (
							<Controller
								name="rentPerMonth"
								control={form?.control}
								render={({ field, fieldState }) => (
									<InputField
										field={field}
										fieldState={fieldState}
										item={rentPerMonthInputValues}
									/>
								)}
							/>
						)}

						{(form.watch("sellOrRent") === "Sell" ||
							form.watch("sellOrRent") === "Rent/Sell") && (
							<Controller
								name="sellingPrice"
								control={form?.control}
								render={({ field, fieldState }) => (
									<InputField
										field={field}
										fieldState={fieldState}
										item={sellingPriceInputValues}
									/>
								)}
							/>
						)}

						<Controller
							name="area"
							control={form?.control}
							render={({ field, fieldState }) => (
								<InputField
									field={field}
									fieldState={fieldState}
									item={areaInputValues}
								/>
							)}
						/>

						<Controller
							name="placeType"
							control={form.control}
							render={({ field, fieldState }) => (
								<NativeSelectField
									field={field}
									fieldState={fieldState}
									item={propertiesTypeInputValues}
									onSelectChange={(e) => {
										form.setValue("placeType", e);
									}}
								/>
							)}
						/>

						<Controller
							name="bedsNumber"
							control={form.control}
							render={({ field, fieldState }) => (
								<NativeSelectField
									field={field}
									fieldState={fieldState}
									item={bedsNumberInputValues}
									onSelectChange={(e) => {
										form.setValue("bedsNumber", e);
									}}
								/>
							)}
						/>

						<Controller
							name="bathsNumber"
							control={form?.control}
							render={({ field, fieldState }) => (
								<NativeSelectField
									field={field}
									fieldState={fieldState}
									item={bathsNumberInputValues}
									onSelectChange={(e) => {
										form.setValue("bathsNumber", e);
									}}
								/>
							)}
						/>

						<Controller
							name="furnishing"
							control={form?.control}
							render={({ field, fieldState }) => (
								<NativeSelectField
									field={field}
									fieldState={fieldState}
									item={furnishingInputValues}
									onSelectChange={(e) => {
										form.setValue("furnishing", e);
									}}
								/>
							)}
						/>
					</div>
					<Controller
						name="description"
						control={form?.control}
						render={({ field, fieldState }) => (
							<TextareaField
								field={field}
								fieldState={fieldState}
								item={descriptionInputValues}
							/>
						)}
					/>
				</div>
			</FieldGroup>
		</form>
	);
};

export default AddAdditionPropertyDetailsContent;
