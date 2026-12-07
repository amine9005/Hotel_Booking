"use client";
import { H2 } from "@/components/ui/atoms/heading/heading2";
import { P } from "@/components/ui/atoms/text/Text";
import { BlurFade } from "@/components/ui/Effects/blur-fade";
import { ImageStackCarousel } from "@/components/ui/Effects/ImageStackCarousel";
import SpringIntoPlace from "@/components/ui/Effects/SpringIntoPlace";
import PlaceImageMolecule from "@/components/ui/molecules/PlaceImageMolecule/PlaceImage.molecule";
import { PROPERTY_DATA } from "@/constants/data";
import { BadgeCheck, HeartIcon, MapPin, Phone, User } from "lucide-react";
import Image from "next/image";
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
		<div className="mt-10 container flex flex-col justify-center items-center space-y-12">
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
				<div className="text-lg">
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
				</div>
			</BlurFade>
			<BlurFade
				className="flex w-full flex-col space-y-4"
				delay={0.4}
				inView
				onlyOnce={false}
			>
				<H2 className="text-3xl font-bold" variant={"primary"}>
					Amenities
				</H2>

				<div className="flex gap-2 items-center">
					<BadgeCheck className="text-primary" />
					<span className="text-xl font-semibold">Parking</span>
				</div>
			</BlurFade>
			<BlurFade
				className="flex w-full flex-col space-y-4"
				delay={0.5}
				inView
				onlyOnce={false}
			>
				<div className=" grid  grid-cols-5 items-center">
					<div className="bg-primary h-50 md:h-45 col-span-2 flex flex-col w-full md:p-6 p-4 rounded-bl-4xl rounded-tl-4xl space-y-3">
						<span className="font-semibold">Property Price </span>
						<H2 className="text-2xl md:text-5xl font-semibold">100,000 TND</H2>
						<span className="font-semibold text-center md:text-start text-green-600">
							Available For Sale
						</span>
					</div>
					<div className="col-span-3 h-50 md:h-45 text-secondary flex flex-col w-full bg-white rounded-br-4xl rounded-tr-4xl md:p-6 p-4 space-y-3">
						<div className="flex gap-2 items-center">
							<Phone className="size-5 md:size-8" />{" "}
							<span className="md:text-3xl text-lg font-bold">
								+216 00 000 000
							</span>
						</div>
						<div className="flex gap-2 items-center">
							<Image
								src="/whatsapp.svg"
								alt="WhatsApp"
								width={32}
								height={32}
								className="size-5 md:size-8"
							/>{" "}
							<span className="md:text-3xl text-lg font-bold">
								+216 00 000 000
							</span>
						</div>
						<div className="flex gap-2 items-center">
							<User className="size-5 md:size-8" />{" "}
							<span className="md:text-3xl text-lg font-bold">Name</span>
						</div>
					</div>
				</div>
			</BlurFade>
			<BlurFade
				className="flex w-full flex-col space-y-4"
				delay={0.6}
				inView
				onlyOnce={false}
			>
				<H2 className="text-3xl font-bold" variant={"primary"}>
					Property Details
				</H2>
				<div className="flex justify-center items-center w-full">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-12 space-y-2 p-4 w-full">
						<div className="flex items-center justify-between">
							<span className="text-gray-300 text-lg">Property ID</span>
							<P>PROPERTY_ID</P>
						</div>

						<div className="flex items-center justify-between">
							<span className="text-gray-300 text-lg">Added On</span>
							<P>DD/MM/YYYY</P>
						</div>
						<div className="flex items-center justify-between">
							<span className="text-gray-300 text-lg">Property Type</span>
							<P>PROPERTY_TYPE</P>
						</div>

						<div className="flex items-center justify-between">
							<span className="text-gray-300 text-lg">Status</span>
							<P>STATUS</P>
						</div>
					</div>
				</div>
			</BlurFade>
		</div>
	);
};

export default ViewPropertyAction;
