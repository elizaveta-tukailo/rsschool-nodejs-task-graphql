import { GraphQLBoolean, GraphQLList, GraphQLNonNull } from 'graphql';
import { IPrismaClient } from '../../types/prisma.js';
import { UUIDType } from '../../types/uuid.js';
import {
  ChangeProfileDto,
  ChangeProfileInput,
  CreateProfileDto,
  CreateProfileInput,
  ProfileType,
} from './profile.type.js';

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

export const profileMutations = {
  createProfile: {
    type: new GraphQLNonNull(ProfileType),
    args: {
      dto: { type: new GraphQLNonNull(CreateProfileInput) },
    },
    resolve: async (_, args: { dto: CreateProfileDto }, { prisma }: IPrismaClient) => {
      return await prisma.profile.create({
        data: args.dto,
      });
    },
  },
  changeProfile: {
    type: new GraphQLNonNull(ProfileType),
    args: {
      id: { type: new GraphQLNonNull(UUIDType) },
      dto: { type: new GraphQLNonNull(ChangeProfileInput) },
    },
    resolve: async (
      _,
      args: { id: string; dto: ChangeProfileDto },
      { prisma }: IPrismaClient,
    ) => {
      return await prisma.profile.update({
        where: { id: args.id },
        data: args.dto,
      });
    },
  },
  deleteProfile: {
    type: new GraphQLNonNull(GraphQLBoolean),
    args: {
      id: { type: new GraphQLNonNull(UUIDType) },
    },
    resolve: async (_, args: { id: string }, { prisma }: IPrismaClient) => {
      await prisma.profile.delete({
        where: { id: args.id },
      });
      return true;
    },
  },
};
