"use client";
import { FieldValues } from "react-hook-form";
import {
	Field,
	FieldError,
	// FieldLabel,
} from "@/components/ui/atoms/field/field";
import {
	PlacesAutocomplete,
	SelectedPlace,
} from "@/components/ui/molecules/auto-complete/places-autocomplete";

interface Item {
	name: string;
	labelTitle?: React.ReactNode;
	type?: string;
	placeholder?: string;
	autoComplete: string;
}
interface Props {
	item: Item;
	field: FieldValues;
	fieldState: {
		invalid: boolean;
		isTouched: boolean;
		isDirty: boolean;
		isValidating: boolean;
		error?: { message?: string | undefined } | undefined;
	};
}
interface PlacesAutoComplete extends Props {
	onPlaceSelectFn: (place: SelectedPlace) => void;
	onValueChangeFn: (place: string) => void;
	inputValue: string | undefined;
}
export const GooglePlacesAutocompleteField = ({
	field,
	fieldState,
	onPlaceSelectFn,
	onValueChangeFn,
	inputValue,
}: PlacesAutoComplete) => {
	return (
		<Field className="w-full" data-invalid={fieldState.invalid}>
			<PlacesAutocomplete
				field={field}
				ariaInvalid={fieldState.invalid}
				className="max-w-full w-full"
				value={inputValue}
				onPlaceSelect={(e) => onPlaceSelectFn(e)}
				onValueChange={(e) => onValueChangeFn(e)}
			/>
			{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
		</Field>
	);
};
