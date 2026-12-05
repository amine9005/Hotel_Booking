"use client";
import { FieldGroup } from "@/components/ui/atoms/field/field";
import { Controller } from "react-hook-form";
import { SyntheticEvent } from "react";
import { GooglePlacesAutocompleteField } from "@/components/ui/molecules/input-field/GooglePlacesAutoCompleteField";
import { AddListingFormType } from "@/validations/places.zod";
import { MapPin } from "lucide-react";
import { InputFieldLeftLabel } from "@/components/ui/molecules/input-field/InputField.molecule";

interface Props {
	form: AddListingFormType;
	handle_submit: (formEvent: SyntheticEvent) => void;
	formName: string;
	loading: boolean;
}

const placeNameInputValues = {
	name: "placeName",
	labelTitle: "",
	type: "text",
	placeholder: "Where Are You Looking",
	autoComplete: "off",
};

const AddListingAddressContent = ({ form, formName, handle_submit }: Props) => {
	return (
		<form id={formName} onSubmit={handle_submit}>
			<FieldGroup>
				<div className="flex justify-between items-center w-full gap-4">
					<div className="flex items-center justify-center">
						<MapPin className="size-10 text-primary" />
					</div>
					<Controller
						name="placeAddress"
						control={form?.control}
						render={({ field, fieldState }) => (
							<GooglePlacesAutocompleteField
								onPlaceSelectFn={(e) => {
									console.log("google auto complete ", e);
									form.setValue("placeAddress", e.address);
									form.setValue("lng", e.lng ? e.lng : null);
									form.setValue("lat", e.lat ? e.lat : null);
								}}
								field={field}
								fieldState={fieldState}
								item={placeNameInputValues}
							/>
						)}
					/>

					<Controller
						name="lng"
						control={form?.control}
						render={({ field, fieldState }) => (
							<InputFieldLeftLabel
								field={field}
								fieldState={fieldState}
								showErrorMessage={false}
								item={placeNameInputValues}
							/>
						)}
					/>

					<Controller
						name="lat"
						control={form?.control}
						render={({ field, fieldState }) => (
							<InputFieldLeftLabel
								field={field}
								fieldState={fieldState}
								showErrorMessage={false}
								item={placeNameInputValues}
							/>
						)}
					/>
				</div>
			</FieldGroup>
		</form>
	);
};

export default AddListingAddressContent;
