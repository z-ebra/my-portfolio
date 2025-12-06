export default function ProjectHeader({ title, enTitle, subtitle, enSubtitle, info, description }) {
  return (
      <header className="flex flex-col border-b border-gray-200 pb-16 md:grid md:grid-cols-12 md:gap-x-5">
      {/* 留白列 */}
      
          {/* 
        左侧内容区 
        CHANGED: 在移动端占据全部宽度，中等屏幕 (md:) 以上占据7个网格列
        同时调整了字体大小
      */}
          <div className="flex h-full w-full flex-col justify-between md:col-span-8">
              <div>
                  {/* text-5xl -> text-4xl md:text-5xl */}
                  <h1 className="font-serif text-4xl font-normal text-black/75 md:text-5xl">
                      {title}
                  </h1>
                  <h2 className="font-gramercy mt-2 text-4xl font-extralight tracking-wider text-black/85 uppercase md:text-5xl">
                      {enTitle}
                  </h2>
                  {/* text-3xl -> text-2xl md:text-3xl */}
                  <p className="mt-4 font-serif text-2xl font-extralight text-black/60 md:text-3xl">
                      {subtitle}
                  </p>
                  {/* text-2xl -> text-xl md:text-2xl */}
                  <p className="font-gramercy mt-2 text-xl font-extralight text-black/60 md:text-2xl">
                      {enSubtitle}
                  </p>
              </div>
              {/* text-lg -> text-base md:text-lg */}
              <div className="font-gramercy mt-8 space-y-1 text-base leading-tight font-extralight text-[#7f7d74] md:text-lg">
                  <p>{info.year}</p>
                  <p>{info.type}</p>
                  <p>{info.location}</p>
                  <p>{info.role}</p>
              </div>
          </div>

          {/* 
        右侧描述区
        CHANGED: 在移动端占据全部宽度并增加上边距，中等屏幕 (md:) 以上占据4个网格列
      */}
          <div className="mt-8 flex w-full items-center md:col-span-4 md:mt-0">
              <div className="space-y-4 font-serif text-base leading-relaxed font-extralight text-black/60">
                  {description.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                  ))}
              </div>
          </div>
      </header>
  );
}