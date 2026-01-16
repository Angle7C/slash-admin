import type { ReactNode } from "react";
import { Icon } from "@/components/icon";
import Tabs from "@/components/tabs";
import { useSettings } from "@/store/settingStore";
import { useTabManager } from "@/store/tabStore";
import { Button } from "@/ui/button";
import { cn } from "@/utils";
import AccountDropdown from "../components/account-dropdown";
import NoticeButton from "../components/notice";
import SearchBar from "../components/search-bar";
import SettingButton from "../components/setting-button";

interface HeaderProps {
	leftSlot?: ReactNode;
}

export default function Header({ leftSlot }: HeaderProps) {
	const { multiTab } = useSettings();
	const { tabs, activeKey, handleTabChange, handleTabClose } = useTabManager();

	return (
		<>
			<header
				data-slot="slash-layout-header"
				className={cn(
					"sticky top-0 left-0 right-0 z-app-bar",
					"flex items-center justify-between px-4 grow-0 shrink-0 w-full",
					"bg-background/60 backdrop-blur-xl",
					"h-[var(--layout-header-height)] ",
				)}
			>
				<div className="items-center">{leftSlot} </div>
				<div className="w-[calc(100%-400px)] items-center h-full">
					{multiTab && tabs.length > 0 && (
						<div className=" h-full">
							<Tabs
								tabs={tabs}
								activeKey={activeKey}
								onChange={handleTabChange}
								onClose={handleTabClose}
								className="h-full"
							/>
						</div>
					)}
				</div>
				<div className="flex items-center gap-1">
					<SearchBar />
					<Button
						variant="ghost"
						size="icon"
						className="rounded-full"
						onClick={() => window.open("https://github.com/d3george/slash-admin")}
					>
						<Icon icon="mdi:github" size={24} />
					</Button>
					<Button
						variant="ghost"
						size="icon"
						className="rounded-full"
						onClick={() => window.open("https://discord.gg/fXemAXVNDa")}
					>
						<Icon icon="carbon:logo-discord" size={24} />
					</Button>
					<NoticeButton />
					<SettingButton />
					<AccountDropdown />
				</div>
			</header>
		</>
	);
}
