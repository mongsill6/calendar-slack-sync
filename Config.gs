/**
 * calendar-slack-sync 설정
 * 아래 값들을 본인 환경에 맞게 수정하세요.
 */
const CONFIG = {
  // ─── 캘린더 ───
  CALENDAR_ID: 'primary', // 캘린더 ID (primary = 기본 캘린더)

  // ─── 슬랙 ───
  SLACK_WEBHOOK_URL: '', // Slack Incoming Webhook URL
  SLACK_ENABLED: true,

  // ─── 텔레그램 ───
  TELEGRAM_BOT_TOKEN: '', // @BotFather에서 발급
  TELEGRAM_CHAT_ID: '',   // 채팅/채널 ID
  TELEGRAM_ENABLED: false,

  // ─── 알림 타이밍 (분 단위) ───
  ALERT_MINUTES: [10, 60, 1440], // 10분 전, 1시간 전, 전날(24시간 전)

  // ─── 트리거 간격 (분) ───
  TRIGGER_INTERVAL: 5,

  // ─── 메시지 포맷 ───
  MESSAGE: {
    TIMED_EVENT: '📅 *{title}*\n⏰ {start} ~ {end}\n📍 {location}\n📝 {description}',
    ALL_DAY_EVENT: '📅 *{title}* (종일)\n📆 {date}\n📍 {location}\n📝 {description}',
    NO_LOCATION: '없음',
    NO_DESCRIPTION: '없음',
    HEADER: '🔔 캘린더 알림 ({timing})',
  },

  // ─── 중복 방지 키 접두사 ───
  SENT_KEY_PREFIX: 'sent_',
};
