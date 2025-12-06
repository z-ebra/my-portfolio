// src/components/ComplexGrid.jsx
export default function ComplexGrid({ mainImage, sideImages }) {
    return (
        <div className="my-8 grid grid-cols-12 gap-x-5">
            {/* 留白列 */}
            {/*<div className="hidden md:col-span-0 md:block"></div>*/}

            {/* 左侧小图，移动端会堆叠在顶部 */}
            <div className="order-1 col-span-12 md:order-1 md:col-span-3">
                <div className="flex h-full justify-between space-x-4 md:flex-col md:space-y-4 md:space-x-0">
                    {sideImages.map((img, index) => (
                        <figure key={index} className="flex-1 text-center">
                            <img src={img.src} alt={img.alt} className="h-auto w-full" />
                            <figcaption className="mt-2 font-serif text-xs text-gray-500">{img.caption}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
            {/* 右侧大图 */}
            {/*<div className="order-2 col-span-12 mt-8 md:order-2 md:col-span-3 md:mt-0">*/}
            {/*    <img src={leftImage.src} alt={leftImage.alt} className="h-auto w-full rounded-2xl shadow-lg" />*/}
            {/*</div>*/}
            {/* 右侧大图 */}
            <div className="order-2 col-span-12 mt-8 md:order-2 md:col-span-9 md:mt-0">
                <img src={mainImage.src} alt={mainImage.alt} className="h-auto w-full rounded-2xl shadow-lg" />
            </div>
        </div>
    );
}