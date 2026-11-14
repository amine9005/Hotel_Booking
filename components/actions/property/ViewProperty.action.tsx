"use client";
import { H2 } from "@/components/ui/atoms/heading/heading2";
import { P } from "@/components/ui/atoms/text/Text";
import { BlurFade } from "@/components/ui/Effects/blur-fade";
import { ImageStackCarousel } from "@/components/ui/Effects/ImageStackCarousel";
import SpringIntoPlace from "@/components/ui/Effects/SpringIntoPlace";
import PlaceImageMolecule from "@/components/ui/molecules/PlaceImageMolecule/PlaceImage.molecule";
import { PROPERTY_DATA } from "@/constants/data";
import { HeartIcon, MapPin } from "lucide-react";
import { Suspense } from "react";

const ViewPropertyAction = () => {
	const placesStack = [
		{
			node: (
				<PlaceImageMolecule
					path="/image-1.jpg"
					name={"house"}
					retry_count={1}
					failed_image_path="/travel-placeholder.jpg"
				/>
			),
		},
		{
			node: (
				<PlaceImageMolecule
					path="/image-2.jpg"

					name={"house interior"}
					retry_count={1}
					failed_image_path="/travel-placeholder.jpg"
				/>
			),
		},
		{
			node: (
				<PlaceImageMolecule
					path="/image-3.jpg"

					name={"kitchen"}
					retry_count={1}
					failed_image_path="/travel-placeholder.jpg"
				/>
			),
		},
	];

	return (
		<div className="mt-10 container flex flex-col justify-center items-center">
			<Suspense>
				<ImageStackCarousel stack={placesStack} />
			</Suspense>{" "}
			<BlurFade
				className="w-full flex justify-center items-center"
				delay={0.2}
				inView
			>
				<div className="mt-5 md:mt-12  flex flex-col w-full justify-center items-start">
					<div className="w-full flex items-center justify-between">
						<H2 className="text-xl md:text-2xl lg:text-4xl">
							PROPERTY_TITLE/NAME
						</H2>
						<HeartIcon className="size-12 fill-white" />
					</div>
					<div className="flex gap-2 items-center justify-start">
						<MapPin className="size-5 text-primary" />
						<P className="text-md md:text-lg">PROPERTY ADDRESS</P>
					</div>
				</div>
			</BlurFade>
			<SpringIntoPlace data={PROPERTY_DATA} />
			<BlurFade
				className="flex w-full flex-col space-y-4"
				delay={0.3}
				inView
				onlyOnce={false}
			>
				<H2 className="text-3xl font-bold" variant={"primary"}>
					Description
				</H2>
				<P className="text-lg">
					{"lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
						.split(" ")
						.map((word, idx) => (
							<BlurFade
								key={idx}
								inView
								delay={0.3 + idx * 0.02}
								className="inline-block"
								onlyOnce={false}
							>
								{word}&nbsp;
							</BlurFade>
						))}
				</P>
			</BlurFade>
		</div>
	);
};

export default ViewPropertyAction;
