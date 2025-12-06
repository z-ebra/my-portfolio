// src/components/ImageTextGrid.jsx

export default function ImageTextGrid({ images, headers, descriptions }) {
    // 将图片数组按行分组，每行3张
    const rows = [images.slice(0, 3), images.slice(3, 6), images.slice(6, 9)];

    return (
        <div className="my-8">
            {/* 桌面端布局: grid-cols-4 */}
            <div className="hidden grid-cols-12 gap-x-8 md:grid">
                {/* 图片占据前三栏 */}
                <div className="col-span-8">
                    {/* 头部 */}
                    <div className="mb-4 grid grid-cols-3 gap-x-5 border-b border-gray-300 pb-2">
                        {headers.map((header, index) => (
                            <div key={index} className="font-sans text-sm text-gray-500 uppercase">{header}</div>
                        ))}
                    </div>
                    {/* 图片行 */}
                    {rows.map((rowImages, rowIndex) => (
                        <div key={rowIndex} className="mt-5 grid grid-cols-3 gap-5">
                            {rowImages.map((src, imgIndex) => (
                                <img key={imgIndex} src={src} alt={`grid-img-${rowIndex}-${imgIndex}`} className="aspect-square h-auto w-full rounded-2xl object-cover" />
                            ))}
                        </div>
                    ))}
                </div>

                {/* 文本占据最后一栏，并使用 flex 实现垂直对齐 */}
                <div className="col-span-4 flex flex-col justify-around">
                    {descriptions.map((desc, index) => (
                        <div key={index}>
                            <h3 className="font-serif text-lg font-bold text-gray-800" dangerouslySetInnerHTML={{ __html: desc.title.replace('|', '<span class="font-light">|</span>') }}></h3>
                            <p className="mt-1 font-serif text-base font-light text-gray-600">{desc.text}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* 移动端布局: flex-col */}
            <div className="flex flex-col md:hidden">
                {/* 图片矩阵 */}
                <div>
                    <div className="mb-4 grid grid-cols-3 gap-x-2 border-b border-gray-300 pb-2">
                        {headers.map((header, index) => (
                            <div key={index} className="font-sans text-xs text-gray-500 uppercase">{header}</div>
                        ))}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {images.map((src, index) => (
                            <img key={index} src={src} alt={`grid-img-mobile-${index}`} className="aspect-square h-auto w-full rounded-lg object-cover" />
                        ))}
                    </div>
                </div>

                {/* 描述性文本 */}
                <div className="mt-8 space-y-6">
                    {descriptions.map((desc, index) => (
                        <div key={index}>
                            <h3 className="font-serif text-lg font-bold text-gray-800" dangerouslySetInnerHTML={{ __html: desc.title.replace('|', '<span class="font-light">|</span>') }}></h3>
                            <p className="mt-1 font-serif text-base font-light text-gray-600">{desc.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}