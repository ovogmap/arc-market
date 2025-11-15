import dayjs from "dayjs";

/**
 * 날짜를 상대 시간으로 표현합니다.
 * - 오늘일 때: "오늘"
 * - 1일 전 ~ 30일 전: "1일 전", "2일 전", ... "30일 전"
 * - 1개월 전 ~ 11개월 전: "1개월 전", "2개월 전", ... "11개월 전"
 * - 그 이상: 원본 날짜 반환
 */
export function formatRelativeDate(date: string | Date): string {
  const targetDate = dayjs(date);
  const today = dayjs().startOf("day");
  const targetDay = targetDate.startOf("day");

  // 오늘인지 확인
  if (targetDay.isSame(today)) {
    return "오늘";
  }

  // 날짜 차이 계산
  const daysDiff = today.diff(targetDay, "day");
  const monthsDiff = today.diff(targetDay, "month");

  // 1일 전 ~ 30일 전
  if (daysDiff >= 1 && daysDiff <= 30) {
    return `${daysDiff}일 전`;
  }

  // 1개월 전 ~ 11개월 전
  if (monthsDiff >= 1 && monthsDiff <= 11) {
    return `${monthsDiff}개월 전`;
  }

  // 그 이상이거나 미래 날짜인 경우 원본 날짜 반환
  return targetDate.format("YYYY-MM-DD");
}
