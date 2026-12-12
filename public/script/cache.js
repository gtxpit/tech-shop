export async function cache(key, fetcher, ttl = 5 * 60 * 1000) {
  const data = localStorage.getItem(key);
  const time = localStorage.getItem(`${key}_time`);

  if (data && time && Date.now() - Number(time) < ttl) {
    return JSON.parse(data);
  }

  const result = await fetcher();
  localStorage.setItem(key, JSON.stringify(result));
  localStorage.setItem(`${key}_time`, Date.now());
  return result;
}