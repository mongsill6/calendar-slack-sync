/**
 * calendar-slack-sync
 * 구글 캘린더 이벤트를 슬랙/텔레그램으로 자동 알림
 */

// ─── 메인: 트리거에서 호출 ───
function checkUpcomingEvents() {
  const now = new Date();
  const calendar = CalendarApp.getCalendarById(CONFIG.CALENDAR_ID);
  if (!calendar) {
    Logger.log('캘린더를 찾을 수 없습니다: ' + CONFIG.CALENDAR_ID);
    return;
  }

  const props = PropertiesService.getScriptProperties();

  CONFIG.ALERT_MINUTES.forEach(function (minutes) {
    const windowStart = new Date(now.getTime() + (minutes - CONFIG.TRIGGER_INTERVAL / 2) * 60000);
    const windowEnd = new Date(now.getTime() + (minutes + CONFIG.TRIGGER_INTERVAL / 2) * 60000);

    const events = calendar.getEvents(windowStart, windowEnd);
    events.forEach(function (event) {
      const sentKey = CONFIG.SENT_KEY_PREFIX + event.getId() + '_' + minutes;
      if (props.getProperty(sentKey)) return; // 중복 방지

      const message = formatEvent(event, minutes);
      sendNotifications(message);

      props.setProperty(sentKey, new Date().toISOString());
    });
  });

  cleanOldKeys_(props);
}

// ─── 이벤트 포맷팅 ───
function formatEvent(event, minutes) {
  const isAllDay = event.isAllDayEvent();
  const timing = formatTiming(minutes);
  const header = CONFIG.MESSAGE.HEADER.replace('{timing}', timing);

  let body;
  if (isAllDay) {
    body = CONFIG.MESSAGE.ALL_DAY_EVENT
      .replace('{title}', event.getTitle() || '(제목 없음)')
      .replace('{date}', Utilities.formatDate(event.getAllDayStartDate(), Session.getScriptTimeZone(), 'yyyy-MM-dd'))
      .replace('{location}', event.getLocation() || CONFIG.MESSAGE.NO_LOCATION)
      .replace('{description}', event.getDescription() || CONFIG.MESSAGE.NO_DESCRIPTION);
  } else {
    const tz = Session.getScriptTimeZone();
    body = CONFIG.MESSAGE.TIMED_EVENT
      .replace('{title}', event.getTitle() || '(제목 없음)')
      .replace('{start}', Utilities.formatDate(event.getStartTime(), tz, 'HH:mm'))
      .replace('{end}', Utilities.formatDate(event.getEndTime(), tz, 'HH:mm'))
      .replace('{location}', event.getLocation() || CONFIG.MESSAGE.NO_LOCATION)
      .replace('{description}', event.getDescription() || CONFIG.MESSAGE.NO_DESCRIPTION);
  }

  return header + '\n\n' + body;
}

function formatTiming(minutes) {
  if (minutes >= 1440) return Math.floor(minutes / 1440) + '일 전';
  if (minutes >= 60) return Math.floor(minutes / 60) + '시간 전';
  return minutes + '분 전';
}

// ─── 알림 전송 ───
function sendNotifications(message) {
  if (CONFIG.SLACK_ENABLED && CONFIG.SLACK_WEBHOOK_URL) {
    sendSlack_(message);
  }
  if (CONFIG.TELEGRAM_ENABLED && CONFIG.TELEGRAM_BOT_TOKEN) {
    sendTelegram_(message);
  }
}

function sendSlack_(message) {
  try {
    UrlFetchApp.fetch(CONFIG.SLACK_WEBHOOK_URL, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({ text: message }),
      muteHttpExceptions: true,
    });
  } catch (e) {
    Logger.log('Slack 전송 실패: ' + e.message);
  }
}

function sendTelegram_(message) {
  try {
    const url = 'https://api.telegram.org/bot' + CONFIG.TELEGRAM_BOT_TOKEN + '/sendMessage';
    UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({
        chat_id: CONFIG.TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'Markdown',
      }),
      muteHttpExceptions: true,
    });
  } catch (e) {
    Logger.log('Telegram 전송 실패: ' + e.message);
  }
}

// ─── 오래된 발송 기록 정리 (7일 이상) ───
function cleanOldKeys_(props) {
  const all = props.getProperties();
  const cutoff = new Date(Date.now() - 7 * 86400000);
  Object.keys(all).forEach(function (key) {
    if (key.startsWith(CONFIG.SENT_KEY_PREFIX)) {
      const ts = new Date(all[key]);
      if (ts < cutoff) props.deleteProperty(key);
    }
  });
}

// ─── 트리거 설치 ───
function installTrigger() {
  removeAllTriggers();
  ScriptApp.newTrigger('checkUpcomingEvents')
    .timeBased()
    .everyMinutes(CONFIG.TRIGGER_INTERVAL)
    .create();
  Logger.log('트리거 설치 완료: 매 ' + CONFIG.TRIGGER_INTERVAL + '분');
}

function removeAllTriggers() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    ScriptApp.deleteTrigger(trigger);
  });
}

// ─── 수동 테스트 ───
function testNotification() {
  const message = '🔔 테스트 알림\n\n📅 *테스트 이벤트*\n⏰ 14:00 ~ 15:00\n📍 회의실 A\n📝 calendar-slack-sync 동작 확인';
  sendNotifications(message);
  Logger.log('테스트 알림 전송 완료');
}
