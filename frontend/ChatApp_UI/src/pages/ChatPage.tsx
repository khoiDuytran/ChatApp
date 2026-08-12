import Logout from "@/components/auth/Logout";
import { Button } from "@/components/ui/button";
import { authService } from "@/services/authService";
import { useAuthStore } from "@/stores/useAuthStore";
import { useState } from "react";

const ChatPage = () => {
  const user = useAuthStore((s) => s.user);
  const [info, setInfo] = useState([]);

  const handleGetInfo = async () => {
    const res = await authService.fetchMe();
    setInfo(res.email);
  };
  return (
    <>
      <div>ChatPage</div>
      {user?.username}
      <Button onClick={handleGetInfo}>Get UserInfo</Button>
      {info && <div>{info}</div>}
      <Logout />
    </>
  );
};

export default ChatPage;
