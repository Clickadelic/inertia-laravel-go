import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/shared/app-sidebar"

export default function Layout({ children, name }: { children: React.ReactNode; name: string }) {
  return (
    <SidebarProvider>
      <AppSidebar name={name} />
        <SidebarInset>
			<header className="flex h-14 items-center border-b px-4">
				<SidebarTrigger />
			</header>
			{children}
		</SidebarInset>
    </SidebarProvider>
  )
}