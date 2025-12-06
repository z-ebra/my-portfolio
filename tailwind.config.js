// tailwind.config.js
/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}",
    ],

    // NEW: 添加 safelist 配置
  safelist: [
    {
      // 这个正则表达式确保了所有我们需要的 grid-cols, col-span, 和 gap 类名都会被生成
      pattern: /^(md:)?(grid-cols|col-span|gap-x|gap)-(\d+)$/,
    },
  ],

    theme: {
        extend: {
            fontFamily: {
                // 'sans' 是 Tailwind 中默认的无衬线字体快捷方式
                // 我们把它指向新声明的思源黑体
                sans: ['"Source Han Sans SC"', ...defaultTheme.fontFamily.sans],

                // 'serif' 是默认的衬线字体快捷方式
                // 我们把它指向新声明的思源宋体
                serif: ['"Source Han Serif CN"', ...defaultTheme.fontFamily.serif],
            },
        },
    },
    plugins: [],
}