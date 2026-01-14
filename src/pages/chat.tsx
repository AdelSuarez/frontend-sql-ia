import Message from "../components/message";
import { useChatStore } from "../store/useChatStore";

function Chat() {
  const { messages } = useChatStore();
  return (
    <>
      <section className="chat-container">
        {messages.map((message) => (
          <Message key={message.id} message={message.content} />
        ))}
      </section>
    </>
  );
}

export default Chat;
