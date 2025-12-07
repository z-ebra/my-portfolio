
// src/components/AllPageFooter.jsx

export default function AllPageFooter() {
    return (
        // 这个页脚没有背景，会融入父容器的背景中
        // <footer className="w-full py-8 text-center font-serif text-sm text-gray-800">
        //     <p>&copy; 2024 ZZZZZZebraaaa’s Studio. All rights reserved.   京ICP备2024091003号</p>
        //     <p>Email | haoran.tan@foxmail.com</p>
        // </footer>,
            <footer className="mt-[10px] px-[80px] text-center font-serif text-sm text-gray-300">
            <p>&copy; 2024 ZZZZZZebraaaa’s Studio. All rights reserved.   京ICP备2024091003号</p>
            <p>Email | haoran.tan@foxmail.com</p>
        </footer>
    );
}