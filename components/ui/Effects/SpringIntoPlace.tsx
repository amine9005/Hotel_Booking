"use client";
import type { Variants } from "motion";
import { motion } from "motion/react";
import CategoryCard from "../../ui/organisms/cards/CategoryCard";
import PropertyInfoCard from "../organisms/cards/PropertyInfo.card";

interface Props {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	data: Array<any>;
}

const SpringIntoPlace = ({ data }: Props) => {
	const container_variant: Variants = {
		hidden: { opacity: 1 },
		visible: {
			opacity: 1,
			transition: {
				delayChildren: 0.6,
				staggerChildren: 0.4,
			},
		},
	};

	const card_variant: Variants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				type: "spring",
				stiffness: 150,
				damping: 10,
				ease: "easeInOut",
			},
		},
	};

	return (
		<div className="container my-8 lg:my-15">
			<motion.div
				variants={container_variant}
				initial="hidden"
				whileInView="visible"
				viewport={{ amount: 0.2 }}
				className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-8 mt-20 px-4 md:px-12 lg:px-16"
			>
				{data.map((feature) => (
					<motion.div key={feature.id} variants={card_variant}>
						<PropertyInfoCard key={feature.id} feature={feature} />
					</motion.div>
				))}
			</motion.div>
		</div>
	);
};

export default SpringIntoPlace;
