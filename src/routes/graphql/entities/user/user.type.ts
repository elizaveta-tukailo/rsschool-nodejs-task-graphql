import {
  GraphQLFloat,
  GraphQLInputObjectType,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';
import { UUIDType } from '../../types/uuid.js';
import { ProfileType } from '../profile/profile.type.js';
import { IPrismaClient } from '../../types/prisma.js';
import { User } from '@prisma/client';
import { PostType } from '../post/post.type.js';
import { Static } from '@fastify/type-provider-typebox';
import { createUserSchema } from '../../../users/schemas.js';

export const UserType = new GraphQLObjectType({
  name: 'User',
  fields: () => ({
    id: { type: UUIDType },
    name: { type: GraphQLString },
    balance: { type: GraphQLFloat },
    profile: {
      type: ProfileType,
      resolve: async (user: User, _, { loaders }: IPrismaClient) => {
        return loaders.profileLoader.load(user.id);
      },
    },
    posts: {
      type: new GraphQLList(PostType),
      resolve: async (user: User, _, { loaders }) => {
        return loaders.postsLoader.load(user.id);
      },
    },
    subscribedToUser: {
      type: new GraphQLList(UserType),
      resolve: async (user, _, { loaders }) => {
        return loaders.subscribedToUserLoader.load(user.id);
      },
    },
    userSubscribedTo: {
      type: new GraphQLList(UserType),
      resolve: async (user, _, { loaders }) => {
        return loaders.userSubscribedToLoader.load(user.id);
      },
    },
  }),
}) as GraphQLObjectType;

export const CreateUserInput = new GraphQLInputObjectType({
  name: 'CreateUserInput',
  fields: {
    name: { type: GraphQLString },
    balance: { type: GraphQLFloat },
  },
});

export const ChangeUserInput = new GraphQLInputObjectType({
  name: 'ChangeUserInput',
  fields: {
    name: { type: GraphQLString },
    balance: { type: GraphQLFloat },
  },
});

export type CreateUserDto = Static<(typeof createUserSchema)['body']>;
export type ChangeUserDto = Static<(typeof createUserSchema)['body']>;
