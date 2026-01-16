import { X } from "lucide-react";
import type { TabItem } from "@/store/tabStore";
import { ScrollArea } from "@/ui/scroll-area";
import { cn } from "@/utils";

interface TabsProps {
	tabs: TabItem[];
	activeKey: string;
	onChange: (key: string) => void;
	onClose: (key: string) => void;
	className?: string;
}

export default function Tabs({ tabs, activeKey, onChange, onClose, className }: TabsProps) {
	return (
		<div
			data-slot="slash-layout-tabs"
			className={cn("h-[var(--layout-multi-tabs-height)] border-b border-border bg-background ", className)}
		>
			<ScrollArea className="h-full" aria-orientation="horizontal">
				<div className="flex items-center h-full gap-1 px-2 min-w-max">
					{tabs.map((tab) => (
						<div
							key={tab.key}
							className={cn(
								"flex items-center gap-2 px-4 py-2 rounded-md cursor-pointer transition-all duration-200",
								"text-sm font-medium whitespace-nowrap shrink-0",
								activeKey === tab.key
									? "bg-primary/10 text-primary border-b-2 border-primary"
									: "hover:bg-background-paper text-muted-foreground",
								tab.closable === false && "pr-4",
							)}
							onClick={() => onChange(tab.key)}
						>
							{tab.icon && <span className="text-sm">{tab.icon}</span>}
							<span>{tab.title}</span>
							{tab.closable !== false && (
								<button
									type="button"
									className="flex items-center justify-center w-4 h-4 rounded-full hover:bg-muted transition-colors"
									onClick={(e) => {
										e.stopPropagation();
										onClose(tab.key);
									}}
								>
									<X className="w-3 h-3 text-muted-foreground" />
								</button>
							)}
						</div>
					))}
				</div>
			</ScrollArea>
		</div>
	);
}
