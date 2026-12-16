# FIRSTORY

![FIRSTORY 대표 이미지](./public/images/firstory-cover.png)

**공식 사이트:** [FIRSTORY](https://www.firstoryofficial.com/)

아이의 경험을 바탕으로 보호자와 아이가 대화를 시작하고, 함께 읽을 맞춤형 동화를 만드는 서비스 FIRSTORY의 프론트엔드입니다.

## 주요 기능

- 이메일·카카오 회원가입 및 로그인, 보호자 동의
- 아이 프로필과 이메일 알림 설정
- 상황과 아이 정보를 바탕으로 한 동화 만들기
- AI 인터뷰와 동화 생성 진행 상태 확인
- 동화 미리보기, 수정·다시 만들기, 서재에서 읽기

## 기술 스택

- React 19, React Router 7
- Vite 8
- Motion, React PageFlip
- ESLint 10

## 시작하기

### 준비 사항

- Node.js와 npm

### 모의 API로 실행하기

저장소를 내려받은 뒤 의존성을 설치하고 개발 서버를 실행합니다.

```bash
npm install
npm run dev:mock
```

브라우저에서 [http://localhost:5173](http://localhost:5173)을 엽니다. `dev:mock`은 프론트엔드와 개발용 모의 API를 함께 실행하므로 실제 서버 계정 없이 화면 흐름을 확인할 수 있습니다.

- 이메일 인증 번호는 `000000`이며, 모의 환경에서는 임의의 이메일과 비밀번호를 사용할 수 있습니다.
- 동화는 처음부터 비어 있습니다. 샘플 동화가 필요하면 `npm run dev:mock -- --seed`로 실행하세요.
- 모의 데이터는 메모리에만 저장되며 서버를 종료하면 사라집니다.
- 생성 단계 기본 대기 시간은 단계당 약 3초입니다. `MOCK_STAGE_MS`로 조정할 수 있습니다.
- `MOCK_IMAGE_DELAY_MS`와 `MOCK_SAVE_DELAY_MS`로 그림 로딩과 저장 지연을 시험할 수 있습니다.

모의 API만 실행하려면 `npm run mock-api`를 사용하세요. 기본 주소는 `http://localhost:8787`입니다.

### 실제 API로 실행하기

프로젝트 루트의 `.env.example`을 참고해 `.env`를 만들고 `API_PROXY_TARGET`을 설정한 뒤 실행합니다.

```dotenv
API_PROXY_TARGET=https://api.firstoryofficial.com
VITE_KAKAO_REST_API_KEY=
```

```bash
npm run dev
```

카카오 로그인을 테스트하려면 `VITE_KAKAO_REST_API_KEY`에 앱의 REST API 키를 설정하고, 카카오 개발자 설정에 리디렉션 URI를 등록하세요.

- 운영: `https://firstoryofficial.com/oauth/kakao`
- 로컬: `http://localhost:5173/oauth/kakao`

모의 API에서는 실제 카카오 키 없이 `/oauth/kakao?code=test1` 경로로 콜백 화면을 확인할 수 있습니다. `.env`에는 개인 키나 실제 계정 정보를 넣고, 커밋하지 마세요.

## 명령어

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | Vite 개발 서버 실행 |
| `npm run dev:mock` | 모의 API와 Vite 개발 서버 함께 실행 |
| `npm run mock-api` | 모의 API만 실행 |
| `npm run build` | 프로덕션 빌드 생성 |
| `npm run preview` | 프로덕션 빌드 미리보기 |
| `npm run lint` | ESLint 검사 |
| `npm run check-api` | 설정한 API 서버 점검 |

### API 점검

`check-api`는 테스트 계정으로 로그인해 서버 응답을 확인합니다. PowerShell에서 계정 정보를 환경 변수로 설정한 뒤 실행하세요.

```powershell
$env:FIRSTORY_EMAIL = "테스트 계정 이메일"
$env:FIRSTORY_PASSWORD = "테스트 계정 비밀번호"
npm run check-api
```

예외 상황 점검과 동화 생성 흐름 점검은 다음 옵션을 사용할 수 있습니다.

```bash
npm run check-api -- --errors
npm run check-api -- --flow
npm run check-api -- --flow --keep
```

`--errors`와 `--flow`는 테스트용 동화를 만들고 점검 후 정리합니다. `--keep`을 추가하면 `--flow`로 만든 동화를 남깁니다. 운영 계정이 아닌 테스트 계정을 사용하세요.

## 주요 경로

| 경로 | 화면 |
| --- | --- |
| `/` 또는 `/home` | 홈 |
| `/auth` | 인증 시작 |
| `/auth/email/signup` | 이메일 회원가입 |
| `/auth/email/login` | 이메일 로그인 |
| `/oauth/kakao` | 카카오 로그인 콜백 |
| `/auth/consent` | 보호자 동의 |
| `/mypage` | 마이페이지 |
| `/scenarios` | 상황 둘러보기 |
| `/story/new` | 동화 만들기 |
| `/story/:storyId/preview` | 동화 미리보기 |
| `/story/:storyId/remake` | 동화 다시 만들기 |
| `/library` | 동화 서재 |
| `/library/:storyId` | 동화 상세 및 읽기 |

## 프로젝트 구조

```text
src/
├── app/                 # 앱 진입점, 라우팅, 공통 화면 처리
├── assets/              # 이미지, 아이콘, 폰트
├── components/          # 공통 UI 컴포넌트와 레이아웃
├── features/            # 인증, 동화 만들기 등 기능별 코드
├── pages/               # 라우트별 페이지
├── services/            # API 통신
└── styles/              # 전역 스타일과 디자인 토큰

scripts/
├── mock-api.mjs         # 개발용 모의 API 서버
├── dev-mock.mjs         # 모의 API와 프론트엔드 동시 실행
└── check-api.mjs        # API 점검 스크립트
```
