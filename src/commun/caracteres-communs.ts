/* Les caractères communs à deux textes (plus longue sous-suite commune) : sert à montrer,
   en combat, ce qui est déjà juste dans la ligne et ce qui reste à corriger. */

export function caracteresCommuns(a: string, b: string): [boolean[], boolean[]] {
  const n = a.length,
    m = b.length,
    dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ka = new Array(n).fill(false),
    kb = new Array(m).fill(false);
  let i = 0,
    j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      ka[i] = kb[j] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }

  return [ka, kb];
}
