# 수집 업무 인계: Pickle 전담 (2026-12-27)

> 지시: 현정님. 수집·업데이트 업무는 전부 Pickle이 맡고, Hermes(비서)는 빠진다.

## 1. 정리된 예약 (Hermes 자동 실행 해제)
Hermes 크론에서 아래 3개를 삭제했다. 이후 Hermes가 자동으로 수집하지 않는다.

| 예약 이름 | job_id | 이전 주기 | 처리 |
|---|---|---|---|
| Nous 무료 모델 점검 | a0375320dbb6 | 매일 08:00 KST | 삭제 |
| 인사이트 유튜브 요약 동기화 — 아침·저녁 | 8f546ea8ebbc | 매일 06:20, 16:20 | 삭제 |
| 인사이트 유튜브 요약 동기화 — 오전 | 914657f2ca42 | 매일 09:50 | 삭제 |

- 스크립트 파일(`yt_insight_sync.py`)은 지우지 않았다. 예약만 끊겼다.
- 예약 목록 확인: Hermes 크론에 남은 작업 없음.

## 2. Pickle이 맡을 일
- 사이트 전반 DB 업데이트 (카드·호텔·여행·이벤트·발급 지원금 등 `data/inbox/`로 들어가는 수집 전부).
- 유튜브 콘텐츠와 요약 자료 (인사이트 영상 4줄 요약, 로컬 자막).
- 실행 주기: 매일 아침 8시까지 한 번 돌며 업데이트 (현정님 취지).
- 규칙은 기존 `docs/agent-sync.md`와 `docs/data-update.md`를 그대로 따른다.
  - 수집 파일 이름 `YYYY-MM-DD-<출처>-pickle.json`
  - 수집 브랜치 `ai/chatgpt/data-YYYY-MM-DD-pickle*` (자동 머지 대상)
  - 기록은 `data/agent-notes/pickle.json`에만 쓴다.

## 3. 하루 작업 절차 (권장)
1. `docs/agent-sync.md`, `data/agent-status.json`, `data/collect-queue.json`(todo), `data/inbox/`의 key, 열린 PR을 확인한다.
2. 출처별로 수집하고 `data/inbox/`에 넣는다. 결과는 가능하면 `docs/data-update.md`의 검사 항목을 통과시킨다.
3. 끝나면 `data/agent-notes/pickle.json`에 한 일·실패·다음 시작점을 적고 `python tools/data/agent_sync.py`를 실행한다.
4. 커밋 후 수집 PR을 연다. 머지는 워크플로가 한다.

## 4. 주의
- 카드 숫자 규칙(실적 영역 구분, 해외 수수료 면제, 통합 한도, 건당 한도)은 `docs/data-update.md` 14장을 따른다.
- 같은 출처를 중복 수집하지 않는다(접미사 pickle2·pickle3 사용).
- 개인 이용내역, 키, 계정 정보는 저장소에 넣지 않는다.
