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

interface Props {
	form: AddRequiredPropertyDetailsFormType;
	handle_submit: (formEvent: SyntheticEvent) => void;
	formName: string;
}

const AddRequiredPropertyDetailsContent = ({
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
	return (
		<form className="w-full" id={formName} onSubmit={handle_submit}>
			<FieldGroup className="w-full">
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
									form.setValue("placeType", e);
								}}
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
			</FieldGroup>
		</form>
	);
};

export default AddRequiredPropertyDetailsContent;
