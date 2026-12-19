"use client";
import { FieldGroup } from "@/components/ui/atoms/field/field";
import { SyntheticEvent } from "react";
import UploadImageArray from "@/components/ui/organisms/upload/UploadImageArray.organism";
import { AddListingImagesFormType } from "@/validations/places.zod";

interface Props {
	form: AddListingImagesFormType;
	handle_submit: (formEvent: SyntheticEvent) => void;
	formName: string;
}

const AddPropertyImageContent = ({ form, formName, handle_submit }: Props) => {
	return (
		<form id={formName} onSubmit={handle_submit}>
			<FieldGroup>
				<div className="flex flex-col justify-center items-start">
					<UploadImageArray
						dirPath="/projects/images/"
						imageRoute="PROJECT IMAGE"
						form={form}
						name={"projectImages"}
					/>
				</div>
			</FieldGroup>
		</form>
	);
};

export default AddPropertyImageContent;
