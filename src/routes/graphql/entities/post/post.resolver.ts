import { GraphQLList } from 'graphql';
import { IPrismaClient } from '../../types/prisma.js';
import { UUIDType } from '../../types/uuid.js';
import { PostType } from './post.type.js';

export const postResolve = {
  posts: {
    type: new GraphQLList(PostType),
    resolve: async (_, __, { prisma }: IPrismaClient) => {
      const posts = await prisma.post.findMany();

      return posts;
    },
  },
  post: {
    type: PostType,
    args: {
      id: { type: UUIDType },
    },
    resolve: async (_, args: { id: string }, { prisma }: IPrismaClient) => {
      const post = await prisma.post.findUnique({
        where: { id: args.id },
      });

      return post;
    },
  },
};
