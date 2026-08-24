import FriendRequestItem from "./FriendRequestItem";
import { useFriendStore } from "@/stores/useFriendStore";

const SentRequests = () => {
  const { sentList } = useFriendStore();

  if (!sentList || sentList.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        You didn't send any add friend request...
      </p>
    );
  }
  return (
    <div className="space-y-3 mt-4">
      <>
        {sentList.map((req) => (
          <FriendRequestItem
            key={req._id}
            requestInfo={req}
            type="sent"
            actions={
              <p className="text-muted-foreground text-sm">
                Waiting the reply...
              </p>
            }
          />
        ))}
      </>
    </div>
  );
};

export default SentRequests;
