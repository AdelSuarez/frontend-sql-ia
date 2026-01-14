interface Props {
  title: string;
  description: string;
}

function Header(props: Props) {
  const { title, description } = props;
  return (
    <>
      <section className="header">
        <div>
          <h2>{title}</h2>
          <h4>{description}</h4>
        </div>
        <a
          href="https://groq.com"
          target="_blank"
          rel="noopener noreferrer"
          className="groq-logo"
        >
          <img
            src="https://console.groq.com/powered-by-groq-dark.svg"
            alt="Powered by Groq for fast inference."
          />
        </a>
      </section>
    </>
  );
}

export default Header;
