"use client";

import AddPropertyImagesCard from "@/components/ui/organisms/cards/listing/AddPropertyImages.card";
import { useProjectImagesForm } from "@/hooks/forms/usePropertyForm.hook";
import { usePropertyImagesSubmit } from "@/hooks/submit/usePropertySubmit.hook";

interface Props {
	nextStep: () => void;
	previousStep: () => void;
}
const AddPropertyImagesAction = ({ nextStep, previousStep }: Props) => {
	const card = { title: "Property Images", description: "" };

	const form = useProjectImagesForm();
	const formName = "AddPropertyImages-Form";
	const { handleSubmit } = form;
	const { onSubmit } = usePropertyImagesSubmit(nextStep);

	return (
		<AddPropertyImagesCard
			loading={false}
			previousStep={previousStep}
			form={form}
			card={card}
			formName={formName}
			handle_submit={handleSubmit(onSubmit)}
		/>
	);
};

export default AddPropertyImagesAction;
