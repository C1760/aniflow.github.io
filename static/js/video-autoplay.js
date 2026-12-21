const videos = document.querySelectorAll('video:has(source[data-src])');
const resumeOnEntry = new WeakSet(videos);

function playVideo(video) {
  const source = video.querySelector('source[data-src]');
  if (!source.hasAttribute('src')) {
    source.src = source.dataset.src;
    video.load();
  }

  // Muting allows inline autoplay under standard browser policies.
  // The native controls remain available if playback is blocked.
  video.play().catch(() => {});
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target: video, isIntersecting } of entries) {
      if (isIntersecting && resumeOnEntry.has(video)) {
        resumeOnEntry.delete(video);
        playVideo(video);
      } else if (!isIntersecting && !video.paused) {
        resumeOnEntry.add(video);
        video.pause();
      }
    }
  });

  videos.forEach((video) => observer.observe(video));
} else {
  videos.forEach(playVideo);
}
