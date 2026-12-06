"use client";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/atoms/card/card";
import { FormEvent } from "react";
import { H2 } from "@/components/ui/atoms/heading/heading2";
import LoadingSubmitButton from "@/components/ui/molecules/loading-submit-button/loadingSubmitButton.molecule";
import AddListingAddressContent from "./AddListingAddress.content";
import { AddListingFormType } from "@/validations/places.zod";
// import SocialLoginsOrganism from "@/components/ui/organisms/social-logins/SocialLogins.organism";
interface Card {
	title?: React.ReactNode;
	description?: React.ReactNode;
}

interface Props {
	form: AddListingFormType;
	card: Card;
	formName: string;
	loading: boolean;
	handle_submit: (formEvent: FormEvent) => void;
}

const AddListingAddressCard = ({
	form,
	card,
	formName,
	handle_submit,
	loading,
}: Props) => {
	return (
		<Card className="w-full sm:max-w-md md:min-w-lg lg:min-w-xl">
			<CardHeader>
				<CardTitle className="flex justify-center items-center">
					<H2 size={"xl"}>{card.title}</H2>
				</CardTitle>
				<CardDescription>{card.description}</CardDescription>
			</CardHeader>
			<CardContent>
				<AddListingAddressContent
					form={form}
					formName={formName}
					handle_submit={handle_submit}
					loading={loading}
				/>
			</CardContent>
			<CardFooter className="flex flex-col space-y-2">
				<div className="flex justify-center items-center w-full">
					<LoadingSubmitButton
						width={"full"}
						loading={loading}
						formName={formName}
					>
						Next
					</LoadingSubmitButton>
				</div>
			</CardFooter>
		</Card>
	);
};

export default AddListingAddressCard;
