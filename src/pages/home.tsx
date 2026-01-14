import FooterInput from "../components/footer_input";
import Header from "../components/header";
import Welcome from "../components/welcome";
import { useChatStore } from "../store/useChatStore";
import Chat from "./chat";

function Home() {
  const { hasMessages } = useChatStore();
  return (
    <>
      <div className="app-container">
        <Header
          title="AI Assitant for SQL"
          description="Text to SQL Generator"
        />
        <section className="chat">
          {hasMessages() ? <Chat /> : <Welcome />}
        </section>

        <FooterInput />
      </div>
    </>
  );
}

export default Home;
