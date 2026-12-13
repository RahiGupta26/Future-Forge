import { BrainIcon, UserIcon } from '../common/NeoIcons';

function ChatMessage({ message }) {
  return (
    <div className={`chat-message ${message.type}`}>
      <div className="chat-message-avatar">
        {message.type === 'mentor' ? <BrainIcon size={17} /> : <UserIcon size={17} />}
      </div>
      <div className="chat-message-bubble">
        {message.text}
      </div>
    </div>
  );
}

export default ChatMessage;
