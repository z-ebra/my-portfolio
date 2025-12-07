import React from 'react';

// 这里接收 props，同时兼容 src 和 videoUrl 两个名字
function VideoEmbed({ src, videoUrl }) {
  // 1. 获取链接（优先用 videoUrl，如果没有就用 src）
  let finalUrl = videoUrl || src;

  if (!finalUrl) return null;

  // 2. 智能处理 Bilibili 链接
  // 如果用户填的是普通的 www.bilibili.com/video/BVxxx，自动转换成嵌入链接
  if (finalUrl.includes('bilibili.com/video/')) {
    // 提取 BV 号 (例如 BV14zSiBKEVd)
    const bvMatch = finalUrl.match(/(BV\w+)/);
    if (bvMatch) {
      const bvid = bvMatch[1];
      // 构造高清嵌入链接
      finalUrl = `https://player.bilibili.com/player.html?bvid=${bvid}&high_quality=1&danmaku=0`;
    }
  }

  return (
    <div className="w-full mt-10 mb-10">
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl bg-black">
        <iframe
          src={finalUrl}
          title="Video Player"
          className="absolute top-0 left-0 w-full h-full"
          scrolling="no" 
          border="0" 
          frameBorder="0" 
          framespacing="0" 
          allowFullScreen={true}
          sandbox="allow-top-navigation allow-same-origin allow-forms allow-scripts"
        ></iframe>
      </div>
    </div>
  );
}

export default VideoEmbed;