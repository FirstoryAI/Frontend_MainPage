import clothesTeethStory from '../../assets/sample-stories/clothesTeeth/story.json';
import emotionStory from '../../assets/sample-stories/emotion/story.json';
import familyApartStory from '../../assets/sample-stories/familyApart/story.json';
import friendStory from '../../assets/sample-stories/friend/story.json';
import friendLeftOutStory from '../../assets/sample-stories/friendLeftOut/story.json';
import kindergartenStory from '../../assets/sample-stories/kindergarten/story.json';
import kindergartenScaredStory from '../../assets/sample-stories/kindergartenScared/story.json';
import tantrumStory from '../../assets/sample-stories/tantrum/story.json';

const sampleImages = import.meta.glob('../../assets/sample-stories/*/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

// 팝업에 보여 줄 작은 표지(512px)예요. 원본 표지(1024px, 장당 200KB 넘음)는 책 읽기 화면에서만 써요. (#261)
// 예시 동화 zip을 바꾸면 `python scripts/make-sample-thumbs.py`로 다시 만들어요.
const sampleThumbs = import.meta.glob('../../assets/sample-story-thumbs/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

// 쪽마다 낭독 음성이에요. (audio/page-01.mp3 …, 번호는 pageNo와 같아요) 아이와 읽기의 서버 audioUrl과 같게 쪽마다 한 파일을 틀어요.
const sampleAudios = import.meta.glob('../../assets/sample-stories/*/audio/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
});

const stories = [
  friendStory,
  friendLeftOutStory,
  emotionStory,
  familyApartStory,
  kindergartenStory,
  kindergartenScaredStory,
  tantrumStory,
  clothesTeethStory,
];

const imageUrl = (cardId, filename) =>
  sampleImages[`../../assets/sample-stories/${cardId}/${filename}`];

const audioUrl = (cardId, pageNo) =>
  sampleAudios[`../../assets/sample-stories/${cardId}/audio/page-${String(pageNo).padStart(2, '0')}.mp3`] ?? null;

export const sampleStories = Object.fromEntries(stories.map((story) => [
  story.cardId,
  {
    title: story.title,
    coverUrl: imageUrl(story.cardId, story.cover),
    thumbUrl: sampleThumbs[`../../assets/sample-story-thumbs/${story.cardId}.webp`] ?? imageUrl(story.cardId, story.cover),
    // 뒤표지가 있으면 예시 동화도 앞표지부터 펼치고 마지막에 뒤표지로 덮어요. (#235)
    backCoverUrl: story.backCover ? imageUrl(story.cardId, story.backCover) : null,
    pages: story.pages.map((page) => ({
      ...page,
      imageUrl: imageUrl(story.cardId, page.image),
      audioUrl: audioUrl(story.cardId, page.pageNo),
    })),
  },
]));

// 그림을 미리 받아 브라우저에 담아 둬요. 한 번 받은 그림은 다시 받지 않아요.
const preloaded = new Set();

function preloadImage(url) {
  if (!url || preloaded.has(url) || typeof Image === 'undefined') return;
  preloaded.add(url);
  const image = new Image();
  image.decoding = 'async';
  image.src = url;
}

// 카드에 손을 올리거나 누르는 순간, 그 카드의 팝업 표지를 먼저 받아 둬요.
export function preloadSampleThumb(cardId) {
  preloadImage(sampleStories[cardId]?.thumbUrl);
}

// 팝업을 열면 '예시 동화 읽어보기'에서 바로 펼칠 큰 표지를 받아 둬요.
export function preloadSampleReader(cardId) {
  preloadImage(sampleStories[cardId]?.coverUrl);
}

// 홈·이야기 목록이 다 뜬 뒤 쉬는 틈에 팝업 표지를 모두 받아 둬요. (8장 합쳐 300KB 안쪽) 화면을 떠나면 멈춰요.
export function preloadSampleThumbsWhenIdle() {
  if (typeof window === 'undefined') return () => {};
  const run = () => Object.keys(sampleStories).forEach(preloadSampleThumb);
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout: 3000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(run, 1500);
  return () => window.clearTimeout(id);
}
