export function validateEmail(email: string) {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
}
export function validateName(name: string) {
  const re = /^[a-zA-Z\s]+$/;
  return re.test(String(name));
}
export function validateMessage(message: string) {
  const trimmed = message.trim();
  // Must contain at least one alphanumeric character
  return trimmed.length > 0 && /[a-zA-Z0-9]/.test(trimmed);
}
export function validatePhone(phone: string) {
  if (!phone.trim()) {
    return false;
  }
  const re =
    /^(?:\+1\s?|001\s?)?(?:\(\d{3}\)\s?|\d{3}[-.\s]?)?\d{3}[-.\s]?\d{4}$/;
  return re.test(String(phone));
}
export function validateCity(city: string) {
  const re = /^[a-zA-Z\s]+$/;
  return re.test(String(city));
}

export function validateState(state: string) {
  const re = /^[a-zA-Z\s]+$/;
  return re.test(String(state));
}

export function validateVenue(venue: string) {
  const re = /^[a-zA-Z\s]+$/;
  return re.test(String(venue));
}
export function validateForm(
  name: string,
  email: string,
  phone: string,
  message: string,
) {
  return (
    validateName(name) &&
    validateEmail(email) &&
    validatePhone(phone) &&
    validateMessage(message)
  );
}

export const formatDate = (date: Date | string | undefined) => {
  if (!date) {
    return "";
  }

  // If it's already a Date, use it directly
  if (date instanceof Date) {
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  // If it's a string, parse it
  const [year, month, day] = date.split("-").map(Number);
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const formatMonthDay = (date: string | undefined) => {
  if (!date) {
    return "";
  }
  const [, month, day] = date.split("-");
  return `${month}/${day}`;
};

export const formatTime = (time: string | undefined) => {
  if (!time) {
    return "";
  }
  const [hour, minute] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hour, minute);
  return date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
};

export function getDayOfWeek(date: string) {
  if (!date) return "";
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
  });
}

export function delayPageLoad(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function delayComponentLoad(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const abbreviateState = (state: string) => {
  const states: Record<string, string> = {
    Alabama: "AL",
    Alaska: "AK",
    Arizona: "AZ",
    Arkansas: "AR",
    California: "CA",
    Colorado: "CO",
    Connecticut: "CT",
    Delaware: "DE",
    Florida: "FL",
    Georgia: "GA",
    Hawaii: "HI",
    Idaho: "ID",
    Illinois: "IL",
    Indiana: "IN",
    Iowa: "IA",
    Kansas: "KS",
    Kentucky: "KY",
    Louisiana: "LA",
    Maine: "ME",
    Maryland: "MD",
    Massachusetts: "MA",
    Michigan: "MI",
    Minnesota: "MN",
    Mississippi: "MS",
    Missouri: "MO",
    Montana: "MT",
    Nebraska: "NE",
    Nevada: "NV",
    "New Hampshire": "NH",
    "New Jersey": "NJ",
    "New Mexico": "NM",
    "New York": "NY",
    "North Carolina": "NC",
    "North Dakota": "ND",
    Ohio: "OH",
    Oklahoma: "OK",
    Oregon: "OR",
    Pennsylvania: "PA",
    "Rhode Island": "RI",
    "South Carolina": "SC",
    "South Dakota": "SD",
    Tennessee: "TN",
    Texas: "TX",
    Utah: "UT",
    Vermont: "VT",
    Virginia: "VA",
    Washington: "WA",
    "West Virginia": "WV",
    Wisconsin: "WI",
    Wyoming: "WY",
  };
  return states[state] || state;
};
