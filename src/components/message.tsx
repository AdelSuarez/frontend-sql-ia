interface Props {
  message: string;
}

function Message(props: Props) {
  const { message } = props;
  return (
    <>
      <div className="">
        <div className="message">
          <p>{message}</p>
        </div>
      </div>
    </>
  );
}

export default Message;
