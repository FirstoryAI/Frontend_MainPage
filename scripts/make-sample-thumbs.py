"""예시 동화 팝업에 쓰는 작은 표지를 만들어요. (#261)

팝업의 표지 칸은 256px라, 1024px 원본(장당 200KB 넘음) 대신 512px로 줄인 표지를 따로 둬요.
원본은 책 읽기 화면에서 그대로 써요.

예시 동화 zip을 새로 받아 src/assets/sample-stories/를 바꾸면 다시 돌려 주세요.
    python scripts/make-sample-thumbs.py
"""
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
STORIES = ROOT / 'src' / 'assets' / 'sample-stories'
THUMBS = ROOT / 'src' / 'assets' / 'sample-story-thumbs'
SIZE = 512
QUALITY = 80


def main():
    THUMBS.mkdir(exist_ok=True)
    for story_json in sorted(STORIES.glob('*/story.json')):
        story = json.loads(story_json.read_text(encoding='utf-8'))
        source = story_json.parent / story['cover']
        target = THUMBS / f"{story['cardId']}.webp"
        with Image.open(source) as image:
            image = image.convert('RGB')
            image.thumbnail((SIZE, SIZE), Image.LANCZOS)
            image.save(target, 'WEBP', quality=QUALITY, method=6)
        print(f'{target.relative_to(ROOT)}  {target.stat().st_size // 1024}KB')


if __name__ == '__main__':
    main()
