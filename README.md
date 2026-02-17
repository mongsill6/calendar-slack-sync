# 📅 calendar-slack-sync

구글 캘린더 이벤트를 슬랙 채널과 텔레그램으로 자동 알림하는 Google Apps Script 프로젝트입니다.

## ✨ 주요 기능

- **캘린더 이벤트 자동 조회** — 지정 캘린더에서 다가오는 이벤트 감지
- **슬랙 알림** — Incoming Webhook으로 채널에 자동 전송
- **텔레그램 알림** — Bot API를 통한 메시지 전송
- **다중 타이밍** — 10분 전, 1시간 전, 전날 알림 (커스텀 가능)
- **종일/시간 이벤트 구분** — 이벤트 유형에 맞는 포맷 자동 적용
- **중복 알림 방지** — PropertiesService로 발송 이력 관리
- **매 5분 자동 체크** — 시간 기반 트리거

## 🚀 설치 방법

### 1. 스크립트 생성
1. [Google Apps Script](https://script.google.com)에서 새 프로젝트 생성
2. `Code.gs`, `Config.gs` 파일 내용 복사

### 2. 슬랙 설정
1. [Slack API](https://api.slack.com/apps)에서 앱 생성
2. **Incoming Webhooks** 활성화 → Webhook URL 복사
3. `Config.gs`의 `SLACK_WEBHOOK_URL`에 붙여넣기

### 3. 텔레그램 설정 (선택)
1. [@BotFather](https://t.me/BotFather)에서 봇 생성 → 토큰 복사
2. 채팅/그룹 ID 확인
3. `Config.gs`에 토큰과 채팅 ID 입력, `TELEGRAM_ENABLED: true`로 변경

### 4. 트리거 설치
1. Apps Script 에디터에서 `installTrigger` 함수 실행
2. 권한 승인

### 5. 테스트
- `testNotification` 함수 실행하여 알림 수신 확인

## 🛒 이커머스 활용 예시

| 활용 사례 | 설명 |
|-----------|------|
| **팀 미팅 알림** | 주간 회의, 스탠드업 시작 전 슬랙 채널에 리마인더 |
| **프로모션 일정** | 타임세일, 기획전 시작/종료 알림으로 운영팀 즉시 대응 |
| **입출고 스케줄** | 물류 입고/출고 일정을 담당자 채널에 자동 공유 |
| **정산 마감일** | 월말 정산, 세금계산서 발행 기한 리마인더 |
| **시즌 캠페인** | 블프, 연말 세일 등 주요 일정 D-day 카운트다운 |

## ⚙️ 설정 옵션

`Config.gs`에서 모든 설정을 관리합니다:

```javascript
CONFIG.CALENDAR_ID        // 대상 캘린더 ID
CONFIG.SLACK_WEBHOOK_URL  // 슬랙 웹훅 URL
CONFIG.ALERT_MINUTES      // 알림 타이밍 배열 [10, 60, 1440]
CONFIG.TRIGGER_INTERVAL   // 트리거 체크 간격 (분)
CONFIG.MESSAGE            // 메시지 포맷 템플릿
```

## 📁 파일 구조

```
calendar-slack-sync/
├── Code.gs           # 메인 로직 (이벤트 조회, 알림 전송, 트리거)
├── Config.gs         # 설정값 (캘린더 ID, 웹훅 URL, 타이밍)
├── appsscript.json   # GAS 프로젝트 매니페스트
├── LICENSE           # MIT
└── README.md
```

## 📄 라이선스

MIT License
