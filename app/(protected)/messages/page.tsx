import { ConversationList } from "@/components/messages/ConversationList";
import { MessageThread } from "@/components/messages/MessageThread";

export default function MessagesPage() {
  return (
    <div className="p-6 max-w-6xl flex gap-6 h-[calc(100vh-8rem)]">
      <div className="w-80 shrink-0 border border-gray-200 rounded-xl overflow-hidden bg-white">
        <ConversationList />
      </div>
      <div className="flex-1 border border-gray-200 rounded-xl overflow-hidden bg-white flex flex-col">
        <MessageThread />
      </div>
    </div>
  );
}
