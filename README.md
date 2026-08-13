# 사진 분석기 (Photo Analyzer)

`index.html` 파일 하나로만 동작하는 사진 분석 웹앱입니다. 서버나 빌드 과정 없이, 브라우저에서 Claude(Claude Opus 5)의 API를 직접 호출해서 사진의 내용, 분위기, 세부 사항을 한국어로 분석합니다.

## 사용 방법

1. `index.html` 파일을 더블클릭해서 브라우저로 엽니다 (설치나 서버 실행이 필요 없습니다).
2. 상단의 API 키 입력창에 Anthropic API 키를 입력하고 "저장"을 누릅니다.
   - 키가 없다면 https://console.anthropic.com 에서 발급받으세요.
   - 키는 브라우저의 `localStorage`에만 저장되고, `api.anthropic.com`으로만 직접 전송됩니다.
3. 사진을 드래그 앤 드롭하거나 클릭해서 선택합니다 (JPEG, PNG, GIF, WEBP 지원).
4. "분석하기"를 누르면 결과가 화면에 표시됩니다.

## ⚠️ 보안 주의사항

이 방식은 **개인 사용 / 포트폴리오 데모용**입니다. API 키가 브라우저(클라이언트) 코드에서 직접 사용되므로:

- 이 파일과 브라우저의 localStorage에 저장된 키를 다른 사람과 공유하지 마세요.
- GitHub Pages 등 공개된 곳에 이 파일을 그대로 배포하지 마세요 — 누구나 개발자 도구로 요청을 가로채 키를 알아낼 수 있습니다.
- 여러 사람이 쓰는 서비스로 만들려면 API 키를 서버 쪽에 두는 구조(백엔드 경유)가 필요합니다.

## 구조

- `index.html` — 업로드 UI, API 키 저장, Anthropic API(`https://api.anthropic.com/v1/messages`) 직접 호출까지 전부 포함된 단일 파일입니다.
