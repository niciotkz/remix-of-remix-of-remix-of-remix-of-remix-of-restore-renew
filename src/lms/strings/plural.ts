// Russian noun after a number: 1 студент, 2 студента, 5 студентов, 21 студент, 12 студентов.
// Kazakh keeps the singular after numbers, so it needs no helper.
export function ruPlural(n: number, one: string, few: string, many: string) {
  const mod10 = Math.abs(n) % 10;
  const mod100 = Math.abs(n) % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}
