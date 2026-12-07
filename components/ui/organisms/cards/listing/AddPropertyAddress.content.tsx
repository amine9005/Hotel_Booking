"use client";
import { FieldGroup } from "@/components/ui/atoms/field/field";
import { Controller } from "react-hook-form";
import { SyntheticEvent } from "react";
import { GooglePlacesAutocompleteField } from "@/components/ui/molecules/input-field/GooglePlacesAutoCompleteField";
import { AddPropertyAddressFormType } from "@/validations/places.zod";
import { MapPin } from "lucide-react";

interface Props {
	form: AddPropertyAddressFormType;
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

const AddPropertyAddressContent = ({
	form,
	formName,
	handle_submit,
}: Props) => {
	return (
		<form id={formName} onSubmit={handle_submit}>
			<FieldGroup>
				<div className="flex justify-between items-center w-full gap-4 ">
					<div className="flex items-center justify-center">
						<MapPin className="size-10 text-primary" />
					</div>
					<Controller
						name="placeAddress"
						control={form?.control}
						render={({ field, fieldState }) => (
							<GooglePlacesAutocompleteField
								onPlaceSelectFn={(e) => {
									form.setValue("placeAddress", e.address);
									form.setValue("lng", e.lng ? e.lng : null);
									form.setValue("lat", e.lat ? e.lat : null);
									// console.log("form error: ", form.getErrors());
									// console.log(
									// 	"does form has error: ",
									// 	Object.keys(form.getErrors()).length === 0 ? false : true,
									// );
								}}
								inputValue={form.watch("placeAddress")}
								onValueChangeFn={(e) => {
									form.setValue("placeAddress", e);
								}}
								field={field}
								fieldState={fieldState}
								item={placeNameInputValues}
							/>
						)}
					/>
				</div>
			</FieldGroup>
		</form>
	);
};

export default AddPropertyAddressContent;
