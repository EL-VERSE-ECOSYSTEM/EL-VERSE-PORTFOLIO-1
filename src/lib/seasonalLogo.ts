import decemberLogo from "@/assets/1796481791935 (1).jpg";

export const isDecember = (date = new Date()) => date.getMonth() === 11;

export const getSeasonalLogo = (originalLogo: string, date = new Date()) =>
  isDecember(date) ? decemberLogo : originalLogo;
