export default function SectionHeader({ title, enTitle, children, leftAlign = false }) {
    return (
        // CHANGED: 增加 text-center 和 md:text-left
        <section className={`my-16 ${!leftAlign ? 'text-center md:text-left' : ''}`}>
            <div className="section-title inline-block">
                {/* 调整字体大小 */}
                <h2 className="font-serif break-normal whitespace-pre-line text-xl font-medium text-gray-800 md:text-2xl">{title}</h2>
                <p className="font-gramercy break-normal whitespace-pre-line text-sm font-light text-gray-500 uppercase md:text-base">{enTitle}</p>
                {/* CHANGED: 增加 mx-auto 和 md:mx-0 */}
                <hr className={`mt-2 w-24 border-gray-300 ${!leftAlign ? 'mx-auto md:mx-0' : ''}`} />
            </div>
            {/* 
        children 会渲染传递给这个组件的任何内部内容 
        这让它变得非常灵活
      */}
            {children && <div className="content-body mt-8">{children}</div>}
        </section>
    );
}