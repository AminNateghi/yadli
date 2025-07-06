export function cleanData(data: any) {
  let cleanedData = { ...data };
  for (const key in cleanedData) {
    if (cleanedData[key] === null) {
      (cleanedData[key] as any) = '';
    }
  }
  return cleanedData;
}
