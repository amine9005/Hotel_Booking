"use client";
import { useParams } from "next/navigation";
import AddListingAddressCard from "@/components/ui/organisms/cards/listing/AddListingAddress.card";
import { useListingAddressForm } from "@/hooks/forms/useListingForm.hook";
import { useListingAddressSubmit } from "@/hooks/submit/useListingSubmit.hook";

interface Props {
	nextStep: () => void;
}

const AddListingAddressAction = ({ nextStep }: Props) => {
	const params = useParams();

	const card = {
		title: params?.id ? "Edit Property Address" : "Enter Property Address",
		description: "",
	};

	const form = useListingAddressForm();
	const formName = "addListingAddress-Form";
	const { handleSubmit } = form;
	const { onSubmit, loading } = useListingAddressSubmit(nextStep);

	return (
		<AddListingAddressCard
			loading={loading}
			form={form}
			card={card}
			formName={formName}
			handle_submit={handleSubmit(onSubmit)}
		/>
	);
};

export default AddListingAddressAction;
