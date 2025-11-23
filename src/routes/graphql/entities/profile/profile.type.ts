import { GraphQLBoolean, GraphQLInt, GraphQLObjectType } from 'graphql';
import { UUIDType } from '../../types/uuid.js';
import { MemberTypeType } from '../member-type/member-type.type.js';
import { IPrismaClient } from '../../types/prisma.js';
import { Profile } from '@prisma/client';

export const ProfileType = new GraphQLObjectType({
  name: 'Profile',
  fields: () => ({
    id: { type: UUIDType },
    isMale: { type: GraphQLBoolean },
    yearOfBirth: { type: GraphQLInt },
    userId: { type: UUIDType },
    memberType: {
      type: MemberTypeType,
      resolve: async (profile: Profile, _, { prisma }: IPrismaClient) => {
        return await prisma.memberType.findUnique({
          where: { id: profile.memberTypeId },
        });
      },
    },
  }),
});
