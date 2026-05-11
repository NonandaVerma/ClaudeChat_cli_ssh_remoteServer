import { HiUser } from 'react-icons/hi';

const UserMessage = ({ content }) => {
  return (
    <div className="flex justify-end w-full mb-8">
      <div className="flex flex-row-reverse gap-4 max-w-[80%] items-start">
        <div className="w-10 h-10 rounded-xl bg-brand-orange flex items-center justify-center shrink-0 shadow-lg border-2 border-white/10">
          <HiUser className="text-brand-dark" size={22} />
        </div>
        
        <div className="bg-(--color-ui-bubble) shadow-2xl rounded-2xl rounded-tr-none px-5 py-3 border border-white/5 transition-colors duration-300">
          <p className="text-sm font-bold leading-relaxed text-(--color-ui-bubble-text)">
            {content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserMessage;