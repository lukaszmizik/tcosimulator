import assert from 'node:assert/strict'
import { buildShowCardGraphData } from '../src/showCardGraphData.ts'
import { modeLanes } from '../vendor/cardviewer/src/lib/activityChartLayout.ts'
import type { ActivityHistoryEntry, CardData, ManualEntrySegment } from '../src/TachoTypes.ts'

const MINUTE = 60_000
const day = Date.UTC(2026, 10, 16)

function minute(
  index: number,
  driver1: ActivityHistoryEntry['driver1'],
  driver2: ActivityHistoryEntry['driver2'],
  isCrew: boolean,
): ActivityHistoryEntry {
  return {
    minuteStartUtc: day + 8 * 3_600_000 + index * MINUTE,
    driver1,
    driver2,
    isCrew,
    driver1CardId: 'zmizik',
    driver2CardId: 'novak',
  }
}

const card1: CardData = { name: 'Lukas', surname: 'Mizik', lastWithdrawal: null, templateId: 'zmizik', cardNumber: 'V1' }
const card2: CardData = { name: 'Jan', surname: 'Novak', lastWithdrawal: null, templateId: 'novak', cardNumber: 'V2' }

export async function main() {
  const manual: ManualEntrySegment[] = [
    { activityId: 'UNKNOWN', day: 16, month: 11, year: 2026, hour: 9, minute: 0, isManualEntry: true },
    { activityId: 'REST', day: 16, month: 11, year: 2026, hour: 9, minute: 30, isManualEntry: true },
    { activityId: 'START_COUNTRY', day: 16, month: 11, year: 2026, hour: 8, minute: 0, countryCode: 'CZ', isManualEntry: true },
  ]
  const graph = buildShowCardGraphData({
    activityHistory: [
      minute(0, 'driving', 'availability', true),
      minute(1, 'driving', 'availability', true),
      minute(3, 'rest', 'rest', false),
    ],
    cardActivityHistoryByTemplateId: {},
    driver1ManualEntryBuffer: manual,
    driver2ManualEntryBuffer: [],
    card1Data: card1,
    card2Data: card2,
    card1StoredLastWithdrawal: null,
    card2StoredLastWithdrawal: null,
    refMs: day + 12 * 3_600_000,
  })
  const slot1 = graph.days.flatMap((item) => item.activities)
  const driving = slot1.find((item) => item.type === 'řízení')
  assert.equal(driving?.isCrew, true)
  assert.equal(driving?.slot, 1)
  assert.equal(driving?.durationMinutes, 2)
  const laterRest = slot1.find((item) => item.type === 'odpočinek' && item.isManualEntry !== true)
  assert.ok(driving && laterRest && laterRest.startMs > driving.endMs)
  assert.equal(slot1.some((item) => item.type === 'neznámá' && item.isManualEntry === true), true)
  assert.equal(graph.countryMarkers[0]?.countryCode, 'CZ')
  assert.equal(typeof graph.countryMarkers[0]?.recordedAtUtc, 'number')
  const slot2 = graph.card2Data?.days.flatMap((item) => item.activities) ?? []
  const availability = slot2.find((item) => item.type === 'pohotovost')
  assert.equal(availability?.isCrew, true)
  assert.equal(availability?.slot, 2)
  assert.deepEqual(modeLanes(true, true), ['out', 'crew'])
  console.log(JSON.stringify({
    virtualSlot1: slot1.map((item) => ({ type: item.type, minutes: item.durationMinutes, crew: item.isCrew, slot: item.slot, manual: item.isManualEntry })),
    virtualSlot2: slot2.map((item) => ({ type: item.type, minutes: item.durationMinutes, crew: item.isCrew, slot: item.slot })),
    lanes: modeLanes(true, true),
  }))
}
