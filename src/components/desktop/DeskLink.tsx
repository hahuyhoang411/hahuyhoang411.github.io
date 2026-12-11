import type { ComponentProps } from "react";
import { canonicalPath } from "@/data/site";

type DeskLinkProps = Omit<ComponentProps<"a">, "href" | "onClick"> & {
	route: string;
	open: (route: string) => void;
};

export default function DeskLink({ open, route, ...props }: DeskLinkProps) {
	return (
		<a
			{...props}
			href={canonicalPath(route)}
			onClick={(event) => {
				if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
				event.preventDefault();
				open(route);
			}}
		/>
	);
}
