// node src/sky.test.ts
import assert from 'node:assert/strict';
import { skyAt, kstMinutes, phaseAt } from './sky.ts';

// 낮은 지금까지의 크림색 그대로
assert.equal(skyAt(12 * 60)['--sky-1'], '#fff7e6');
assert.equal(skyAt(12 * 60)['--glow'], '255 218 168');
// 밤은 자정을 넘어 같은 색, 창빛은 거의 꺼짐
assert.deepEqual(skyAt(23 * 60), skyAt(2 * 60));
assert.ok(+skyAt(0)['--glow-a'] < .2);
// 계단 없이 이어진다: 하루 내내 1분 사이 변화가 작다
for (let m = 0; m < 1440; m++) {
  const a = skyAt(m)['--sky-1'], b = skyAt(m + 1)['--sky-1'];
  const d = Math.max(...[1, 3, 5].map((i) => Math.abs(parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16))));
  assert.ok(d <= 4, `${m}분: ${a} → ${b}`);
}
// 새벽 05:40엔 세로 그라데이션이 다 덮고, 낮·밤엔 없다
assert.equal(skyAt(340)['--dawn'], '1');
assert.equal(skyAt(720)['--dawn'], '0');
assert.equal(skyAt(0)['--dawn'], '0');
// 아침 07:00엔 위쪽 하늘색이 다 덮고, 낮엔 없다
assert.equal(skyAt(420)['--morning'], '1');
assert.equal(skyAt(720)['--morning'], '0');
// 저녁 19:45엔 저녁 그라데이션이 다 덮고, 밤엔 없다
assert.equal(skyAt(1185)['--evening'], '1');
assert.equal(skyAt(0)['--evening'], '0');
// 한국 시각: UTC 15:10 = 다음 날 00:10, ?t= 미리보기
assert.equal(kstMinutes(new Date('2026-12-21T15:10:00Z'), ''), 10);
assert.equal(kstMinutes(new Date(), '?t=18:30'), 1110);
// 시간대: 경계 시각에서 다음 단계로 넘어간다
assert.deepEqual([0, 270, 359, 360, 540, 1020, 1140, 1230, 1439].map(phaseAt), ['night', 'dawn', 'dawn', 'morning', 'day', 'dusk', 'evening', 'night', 'night']);
console.log('✓ sky 테스트 통과');
