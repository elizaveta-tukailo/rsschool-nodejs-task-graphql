import { GraphQLList } from 'graphql';
import { IPrismaClient } from '../../types/prisma.js';
import { MemberTypeId } from '../../../member-types/schemas.js';
import { MemberTypeIdEnum, MemberTypeType } from './member-type.type.js';

export const memberTypeResolve = {
  memberTypes: {
    type: new GraphQLList(MemberTypeType),
    resolve: async (_, __, { prisma }: IPrismaClient) => {
      const memberTypes = await prisma.memberType.findMany();

      return memberTypes;
    },
  },
  memberType: {
    type: MemberTypeType,
    args: {
      id: { type: MemberTypeIdEnum },
    },
    resolve: async (_, args: { id: MemberTypeId }, { prisma }: IPrismaClient) => {
      const memberType = await prisma.memberType.findUnique({
        where: { id: args.id },
      });

      return memberType;
    },
  },
};
