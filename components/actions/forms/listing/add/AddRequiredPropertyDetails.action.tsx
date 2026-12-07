"use client";

import AddRequiredPropertyDetailsCard from "@/components/ui/organisms/cards/listing/AddRequiredPropertyDetails.card";
import { useRequiredPropertyDetailsForm } from "@/hooks/forms/usePropertyForm.hook";
import { useRequiredPropertyDetailsSubmit } from "@/hooks/submit/usePropertySubmit.hook";

interface Props {
	nextStep: () => void;
	previousStep: () => void;
}
const AddRequiredPropertyDetailsAction = ({
	nextStep,
	previousStep,
}: Props) => {
	const card = { title: "Add Property Details", description: "" };

	const form = useRequiredPropertyDetailsForm();
	const formName = "addRequiredPropertyDetails-Form";
	const { handleSubmit } = form;
	const { onSubmit } = useRequiredPropertyDetailsSubmit(nextStep);

	return (
		<AddRequiredPropertyDetailsCard
			loading={false}
			previousStep={previousStep}
			form={form}
			card={card}
			formName={formName}
			handle_submit={handleSubmit(onSubmit)}
		/>
	);
};

export default AddRequiredPropertyDetailsAction;
