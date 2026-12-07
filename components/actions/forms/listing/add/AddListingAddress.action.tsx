"use client";
import AddPropertyAddressCard from "@/components/ui/organisms/cards/listing/AddPropertyAddress.card";
import { usePropertyAddressForm } from "@/hooks/forms/usePropertyForm.hook";
import { usePropertyAddressSubmit } from "@/hooks/submit/usePropertySubmit.hook";
import { useParams } from "next/navigation";

interface Props {
	nextStep: () => void;
}

const AddPropertyAddressAction = ({ nextStep }: Props) => {
	const params = useParams();

	const card = {
		title: params?.id ? "Edit Property Address" : "Enter Property Address",
		description: "",
	};

	const form = usePropertyAddressForm();
	const formName = "addPropertyAddress-Form";
	const { handleSubmit } = form;
	const { onSubmit, loading } = usePropertyAddressSubmit(nextStep);

	return (
		<AddPropertyAddressCard
			loading={loading}
			form={form}
			card={card}
			formName={formName}
			handle_submit={handleSubmit(onSubmit)}
		/>
	);
};

export default AddPropertyAddressAction;
