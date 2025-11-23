import { GraphQLList } from 'graphql';
import { IPrismaClient } from '../../types/prisma.js';
import { UUIDType } from '../../types/uuid.js';
import { ProfileType } from './profile.type.js';

export const profileResolve = {
  profiles: {
    type: new GraphQLList(ProfileType),
    resolve: async (_, __, { prisma }: IPrismaClient) => {
      const profiles = await prisma.profile.findMany();

      return profiles;
    },
  },
  profile: {
    type: ProfileType,
    args: {
      id: { type: UUIDType },
    },
    resolve: async (_, args: { id: string }, { prisma }: IPrismaClient) => {
      const profile = await prisma.profile.findUnique({
        where: { id: args.id },
      });

      return profile;
    },
  },
};
