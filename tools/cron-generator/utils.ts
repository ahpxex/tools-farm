const DAYS_OF_WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function build(
  minute: string,
  hour: string,
  dom: string,
  month: string,
  dow: string
): string {
  return `${minute} ${hour} ${dom} ${month} ${dow}`;
}

export function describe(expression: string): string {
  const parts = expression.trim().split(/\s+/);
  if (parts.length !== 5) return "Invalid cron expression (expected 5 fields).";

  const [minute, hour, dom, month, dow] = parts;

  const segments: string[] = [];

  if (minute === "*" && hour === "*" && dom === "*" && month === "*" && dow === "*") {
    return "Every minute.";
  }

  // Minute
  if (minute === "*") {
    segments.push("every minute");
  } else if (minute.includes("/")) {
    segments.push(`every ${minute.split("/")[1]} minutes`);
  } else {
    segments.push(`at minute ${minute}`);
  }

  // Hour
  if (hour === "*") {
    segments.push("of every hour");
  } else if (hour.includes("/")) {
    segments.push(`every ${hour.split("/")[1]} hours`);
  } else {
    segments.push(`past hour ${hour}`);
  }

  // Day of month
  if (dom !== "*") {
    if (dom.includes("/")) {
      segments.push(`every ${dom.split("/")[1]} days`);
    } else {
      segments.push(`on day ${dom} of the month`);
    }
  }

  // Month
  if (month !== "*") {
    if (month.includes("/")) {
      segments.push(`every ${month.split("/")[1]} months`);
    } else {
      const idx = parseInt(month, 10);
      const name = idx >= 1 && idx <= 12 ? MONTHS[idx - 1] : month;
      segments.push(`in ${name}`);
    }
  }

  // Day of week
  if (dow !== "*") {
    if (dow.includes("/")) {
      segments.push(`every ${dow.split("/")[1]} days of the week`);
    } else {
      const idx = parseInt(dow, 10);
      const name = idx >= 0 && idx <= 6 ? DAYS_OF_WEEK[idx] : dow;
      segments.push(`on ${name}`);
    }
  }

  const result = segments.join(", ");
  return result.charAt(0).toUpperCase() + result.slice(1) + ".";
}
