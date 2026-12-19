"use client";

import { useEffect, useRef } from "react";

import {
	InteractiveStepper,
	InteractiveStepperContent,
	InteractiveStepperDescription,
	InteractiveStepperIndicator,
	InteractiveStepperItem,
	InteractiveStepperSeparator,
	InteractiveStepperTitle,
	InteractiveStepperTrigger,
	IStepperMethods,
} from "@/components/ui/Effects/stepper/Stepper.atom";
import AddPropertyAddressAction from "@/components/actions/forms/listing/add//AddListingAddress.action";
import AddRequiredPropertyDetailsAction from "@/components/actions/forms/listing/add//AddRequiredPropertyDetails.action";
import AddPropertyImagesAction from "./AddPropertyImages.action";

const PropertySteps = () => {
	const stepperRef = useRef<HTMLDivElement & IStepperMethods>(null);
	// const { resetData } = useSetProjectDataInStore();

	// useEffect(() => {
	//   resetData();
	// });

	const addPropertySteps = [
		{
			title: "Property Location",
			description: "",
		},
		{
			title: "Required Details",
			description: "",
		},
		{
			title: "Property Images",
			description: "",
		},
		{
			title: "Finish",
			description: "",
		},
	];

	const nextStep = () => {
		if (itemRefs.current) {
			const currentStep = stepperRef.current?.currentStep || 1;
			const totalSteps = stepperRef.current?.totalSteps || 1;
			let index = currentStep + 1;
			if (currentStep + 1 > totalSteps) {
				index = totalSteps;
			}
			stepperRef.current?.goToStep(index);
			if (itemRefs.current) {
				itemRefs.current[index]?.scrollIntoView({
					behavior: "smooth",
					block: "center",
					inline: "center",
				});
			}
		}
	};

	const previousStep = () => {
		const currentStep = stepperRef.current?.currentStep || 1;
		let index = currentStep - 1 || 1;
		if (index === 0) {
			index = 1;
		}
		stepperRef.current?.goToStep(index);
		if (itemRefs.current) {
			itemRefs.current[index]?.scrollIntoView({
				behavior: "smooth",
				block: "center",
				inline: "center",
			});
		}
	};

	const itemRefs = useRef<HTMLDivElement[] | null>([]);

	return (
		<div className="flex justify-center mt-4">
			<div className="w-11/12 max-w-4xl">
				<InteractiveStepper ref={stepperRef}>
					{addPropertySteps.map((value, index) => (
						<InteractiveStepperItem
							key={index}
							ref={(el) => {
								if (itemRefs.current) {
									if (el) {
										itemRefs.current[index] = el;
									}
								}
							}}
						>
							<InteractiveStepperTrigger disableClickToStep={true}>
								<InteractiveStepperIndicator />
								<div>
									<InteractiveStepperTitle>
										{value.title}
									</InteractiveStepperTitle>
									<InteractiveStepperDescription>
										{value.description}
									</InteractiveStepperDescription>
								</div>
							</InteractiveStepperTrigger>
							<InteractiveStepperSeparator />
						</InteractiveStepperItem>
					))}

					<InteractiveStepperContent
						step={1}
						className="flex justify-center items-center mt-10"
					>
						<AddPropertyAddressAction nextStep={nextStep} />
					</InteractiveStepperContent>

					<InteractiveStepperContent
						step={2}
						className="flex justify-center items-center mt-10"
					>
						<AddRequiredPropertyDetailsAction
							nextStep={nextStep}
							previousStep={previousStep}
						/>
					</InteractiveStepperContent>

					<InteractiveStepperContent
						step={3}
						className="flex justify-center items-center mt-10"
					>
						<AddPropertyImagesAction
							nextStep={nextStep}
							previousStep={previousStep}
						/>
					</InteractiveStepperContent>

					<InteractiveStepperContent
						step={3}
						className="flex justify-center items-center mt-10"
					>
						<AddRequiredPropertyDetailsAction
							nextStep={nextStep}
							previousStep={previousStep}
						/>
					</InteractiveStepperContent>
				</InteractiveStepper>

				{/* <div className="mt-4 flex justify-between gap-2">
          <Button variant={"outline"} onClick={() => previousStep()}>
            Previous
          </Button>

          <Button onClick={() => nextStep()}>Next</Button>
        </div> */}
			</div>
		</div>
	);
};

export default PropertySteps;
