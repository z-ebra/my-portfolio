// src/components/TextBelowImage.jsx
export default function TextBelowImage({ src, alt, text }) {
    return (
        <div className="my-16">
            <img src={src} alt={alt} className="h-auto w-full rounded-2xl shadow-lg" />
            <p className="mx-auto mt-8 max-w-3xl text-center font-serif text-lg font-light text-gray-700">
                {text}
            </p>
        </div>
    );
}