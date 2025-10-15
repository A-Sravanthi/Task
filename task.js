function solution(D) {
 
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  
  const daySums = {};
  for (const date in D) {
    const dayIndex = new Date(date).getDay(); 
    const dayName = days[(dayIndex + 6) % 7]; 
    daySums[dayName] = (daySums[dayName] || 0) + D[date];
  }

  
  const r = {};
  for (let i = 0; i < 7; i++) {
    if (daySums[days[i]] !== undefined) {
      r[days[i]] = daySums[days[i]];
    } else {
    
      let p = i - 1, n = i + 1;
      while (p >= 0 && daySums[days[p]] === undefined) p--;
      while (n < 7 && daySums[days[n]] === undefined) n++;

      const pV = p >= 0 ? daySums[days[p]] : 0;
      const nV = n < 7 ? daySums[days[n]] : 0;
      const c = (p >= 0 ? 1 : 0) + (n < 7 ? 1 : 0);

      r[days[i]] = c > 0 ? Math.round((pV + nV) / c) : 0;
    }
  }

  return r;
}
