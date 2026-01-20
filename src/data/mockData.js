import { faker } from '@faker-js/faker';

export const generateTeamMembers = (count = 100) => {
  return Array.from({ length: count }, () => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    return {
      id: faker.string.uuid(),
      firstName,
      lastName,
      shortName: `${firstName.charAt(0)}${lastName.charAt(0)}`,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      avatar: faker.image.avatar(),
      role: faker.helpers.arrayElement(['Admin', 'Super Admin', 'Member', 'Viewer']),
      accountType: faker.helpers.arrayElement(['Standard', 'Premium', 'Enterprise']),
      pin: faker.string.numeric(6),
      status: faker.helpers.arrayElement(['Active', 'Pending']),
      createdAt: faker.date.past().toISOString(),
    };
  });
};

export const TEAM_MEMBERS = generateTeamMembers(435);
