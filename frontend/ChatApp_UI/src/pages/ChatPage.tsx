import ChatWindowLayout from "@/components/chat/ChatWindowLayout";
import { AppSidebar } from "@/components/siderbar/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

const ChatPage = () => {
  return (
    <SidebarProvider>
      <AppSidebar>
        <div className="flex h-screen w-full p-2">
          <ChatWindowLayout />
        </div>
      </AppSidebar>
    </SidebarProvider>
  );
};

export default ChatPage;
