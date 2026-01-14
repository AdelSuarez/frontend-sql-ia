// import { responseApi } from "../services/iaServices";
import { useEffect, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import { useInputStore } from "../store/useInputStore";

function FooterInput() {
  const { input, setInput, clearInput } = useInputStore();
  const addMessage = useChatStore((state) => state.addMessage);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if (trimmedInput) {
      addMessage(trimmedInput, "user");
      clearInput();

      // Resetear altura después de enviar
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        200 // Altura máxima en px
      )}px`;
    }
  }, [input]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <section className="footer-input">
        <div className="input-container">
          <textarea
            ref={textareaRef}
            value={input}
            onKeyDown={handleKeyDown}
            onChange={handleChange}
            className="input"
            placeholder="Type your message here..."
            rows={1}
          />
          <button className="btn-send" onClick={handleSend}>
            <span className="material-icons icon-send">send</span>
            Send
          </button>
        </div>
        <p>IA-generated, for reference only</p>
      </section>
    </>
  );
}

export default FooterInput;
