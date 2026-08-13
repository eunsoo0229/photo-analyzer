# 사진 분석기 (Photo Analyzer)

업로드한 사진을 Claude(Claude Opus 5)가 분석해서 내용, 분위기, 세부 사항을 한국어로 설명해주는 간단한 웹앱입니다.

## 실행 방법

1. 의존성 설치

   ```bash
   npm install
   ```

2. Anthropic API 키 설정

   ```bash
   cp .env.example .env
   ```

   `.env` 파일을 열어 `ANTHROPIC_API_KEY`에 본인의 Anthropic API 키를 입력하세요.
   키가 없다면 https://console.anthropic.com 에서 발급받을 수 있습니다.

3. 서버 실행

   ```bash
   npm start
   ```

4. 브라우저에서 http://localhost:3000 접속

## 사용 방법

- 사진을 드래그 앤 드롭하거나 클릭해서 선택합니다 (JPEG, PNG, GIF, WEBP 지원).
- "분석하기" 버튼을 누르면 서버가 이미지를 Claude에게 전달하고, 결과를 화면에 표시합니다.

## 구조

- `server.js` — Express 서버. `/api/analyze` 엔드포인트에서 이미지를 받아 Anthropic API(Claude Opus 5, vision)에 전달하고 분석 결과를 반환합니다.
- `public/index.html` — 업로드 UI 및 결과 표시 페이지 (별도 빌드 과정 없이 정적으로 서빙됩니다).

## 참고

- 이미지는 서버를 거쳐 Anthropic API로 전송되며, 별도로 저장되지 않습니다.
- 요청 본문 크기 제한은 15MB입니다 (base64 인코딩 기준).
