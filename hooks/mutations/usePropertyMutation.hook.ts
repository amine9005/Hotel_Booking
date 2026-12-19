import axiosInstance from "@/lib/axios";
import { useMutation } from "@tanstack/react-query";

export const useDeleteMutation = () => {
	const useDeleteMutationFn = async ({
		deleteRoute,
		id,
	}: {
		id: string;
		deleteRoute: string;
	}) => {
		const response = await axiosInstance.delete(deleteRoute + id);
		return response;
	};
	return useMutation({
		mutationFn: useDeleteMutationFn,
	});
};
