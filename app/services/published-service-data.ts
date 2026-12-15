import data from "./published-service-data.json";
export type ServiceBrief = {
  title: string;
  group: string;
  existing: boolean;
  intro: string;
  workflow: { title: string; description: string }[];
  example: string;
  additionalExample?: string;
  reviewExample?: string;
  acceptanceChecklist?: string;
  guide?: {
    handoff: { queue: string; work: string; review: string; exception: string };
    audience: string;
    inputs: string[];
    controls: string[];
    scenarios: { title: string; description: string }[];
    related: string[];
  };
  deliverable: string;
  owner: string;
  photo: string;
  alt: string;
  start: string;
  questions: { question: string; answer: string }[];
};
export const serviceBriefs: Record<string, ServiceBrief> = data;
export const publishedSlugs = Object.keys(serviceBriefs).filter((slug) => !serviceBriefs[slug].existing);
