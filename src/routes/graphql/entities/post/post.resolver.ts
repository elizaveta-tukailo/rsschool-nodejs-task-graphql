import { GraphQLBoolean, GraphQLList, GraphQLNonNull } from 'graphql';
import { IPrismaClient } from '../../types/prisma.js';
import { UUIDType } from '../../types/uuid.js';
import {
  ChangePostDto,
  ChangePostInput,
  CreatePostDto,
  CreatePostInput,
  PostType,
} from './post.type.js';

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

export const postMutations = {
  createPost: {
    type: new GraphQLNonNull(PostType),
    args: {
      dto: { type: new GraphQLNonNull(CreatePostInput) },
    },
    resolve: async (_, args: { dto: CreatePostDto }, { prisma }: IPrismaClient) => {
      return await prisma.post.create({
        data: args.dto,
      });
    },
  },
  changePost: {
    type: new GraphQLNonNull(PostType),
    args: {
      id: { type: new GraphQLNonNull(UUIDType) },
      dto: { type: new GraphQLNonNull(ChangePostInput) },
    },
    resolve: async (
      _,
      args: { id: string; dto: ChangePostDto },
      { prisma }: IPrismaClient,
    ) => {
      return await prisma.post.update({
        where: { id: args.id },
        data: args.dto,
      });
    },
  },
  deletePost: {
    type: new GraphQLNonNull(GraphQLBoolean),
    args: {
      id: { type: new GraphQLNonNull(UUIDType) },
    },
    resolve: async (_, args: { id: string }, { prisma }: IPrismaClient) => {
      await prisma.post.delete({
        where: { id: args.id },
      });
      return true;
    },
  },
};
