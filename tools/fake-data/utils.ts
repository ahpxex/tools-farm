import { faker } from "@faker-js/faker";

const generators: Record<string, () => string> = {
  name: () => faker.person.fullName(),
  email: () => faker.internet.email(),
  address: () => faker.location.streetAddress({ useFullAddress: true }),
  phone: () => faker.phone.number(),
  company: () => faker.company.name(),
  sentence: () => faker.lorem.sentence(),
};

export function generate(type: string, count: number): string[] {
  const gen = generators[type];
  if (!gen) return [];
  return Array.from({ length: count }, () => gen());
}

export const DATA_TYPES = Object.keys(generators);
