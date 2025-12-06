export default function FullWidthImage({ src, alt, rounded = false, padding = false, caption }) {
    return (
        // CHANGED: 将 padding 应用在外层容器 figure 上
        <figure className={`my-0 text-center ${padding ? 'p-0' : ''}`}>
            <img
                src={src}
                alt={alt}
                className={`w-full h-auto ${rounded ? 'rounded-2xl shadow-lg' : ''}`}
            />
            {caption && (
                <figcaption className="font-gramercy mt-4 text-lg font-light whitespace-pre-line text-black/60">
                    {caption}
                </figcaption>
            )}
        </figure>
    );
}