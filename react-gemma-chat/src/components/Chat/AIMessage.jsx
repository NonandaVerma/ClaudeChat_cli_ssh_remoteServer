import { HiLightningBolt } from 'react-icons/hi';

const AIMessage = ({ content, isStreaming = false}) => {

  return (

    <div className="flex justify-start w-full mb-8">
      <div className="flex gap-4 max-w-[85%] items-start">
        <div className="w-10 h-10 rounded-xl bg-brand-dark border border-brand-orange/30 flex items-center justify-center shrink-0 shadow-lg">
          <HiLightningBolt className="text-brand-orange" size={22} />
        </div>

        <div className="px-5 py-4 rounded-2xl rounded-tl-none border border-(--color-ui-border)  bg-white/5 backdrop-blur-sm transition-colors duration-300 ">
          <p className="text-sm leading-relaxed text-(--color-ui-text-main) whitespace-pre-wrap">
            {content}
            {isStreaming && ( <span className="animate-pulse"> ▍</span>)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIMessage;