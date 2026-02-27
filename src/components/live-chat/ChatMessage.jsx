


const ChatMessage = ({ props }) => {
  const { name, photo, message } = props;

  return (
    <div className="m-2 p-2 bg-gray-300 rounded-lg flex">
      <img className="w-12 h-12 rounded-full" src={photo} alt="logo" />
      <p className="ml-2 mt-3">
        <span className="font-bold">{name} </span>
        <span> {message}</span>
      </p>
    </div>
  );
};

export default ChatMessage;
