// `null` means the value is still a TODO in PORTFOLIO.md. Components skip it.
export type Site = {
  name: string;
  title: string;
  headline: string;
  supporting: string;
  description: string;
  location: string;
  timeZone: string;
  availability: string | null;
  email: string | null;
  resume: string | null;
  github: string;
  linkedin: string;
};

export type WorkType = {
  label: string;
  title: string;
  copy: string;
  tools: string[];
};

export type Degree = {
  name: string;
  school: string;
  result: string;
};

export type Certificate = {
  name: string;
  issuer: string;
  year: string | null;
  url: string | null;
};
