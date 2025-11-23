import { MemberType, Post, PrismaClient, Profile, User } from '@prisma/client';
import DataLoader from 'dataloader';

export interface DataLoaders {
  memberTypeLoader: DataLoader<string, MemberType | null>;
  postsLoader: DataLoader<string, Post[]>;
  profileLoader: DataLoader<string, Profile | null>;
  userSubscribedToLoader: DataLoader<string, User[]>;
  subscribedToUserLoader: DataLoader<string, User[]>;
}

export const createDataLoaders = (prisma: PrismaClient) => {
  return {
    memberTypeLoader: new DataLoader(async (ids: readonly string[]) => {
      const memberTypes = await prisma.memberType.findMany({
        where: {
          id: { in: Array.from(ids) },
        },
      });
      return ids.map((id) => memberTypes.find((type) => type.id === id) || null);
    }),
    postsLoader: new DataLoader(async (ids: readonly string[]) => {
      const posts = await prisma.post.findMany({
        where: { authorId: { in: Array.from(ids) } },
      });
      return ids.map((id) => posts.filter((post) => post.authorId === id));
    }),
    profileLoader: new DataLoader(async (ids: readonly string[]) => {
      const profiles = await prisma.profile.findMany({
        where: {
          userId: { in: Array.from(ids) },
        },
      });
      return ids.map((id) => profiles.find((profile) => profile.userId === id) || null);
    }),
    userSubscribedToLoader: new DataLoader(async (ids: readonly string[]) => {
      const subscriptions = await prisma.subscribersOnAuthors.findMany({
        where: { subscriberId: { in: Array.from(ids) } },
        include: { author: true },
      });
      return ids.map((id) =>
        subscriptions.filter((sub) => sub.subscriberId === id).map((sub) => sub.author),
      );
    }),
    subscribedToUserLoader: new DataLoader(async (ids: readonly string[]) => {
      const subscriptions = await prisma.subscribersOnAuthors.findMany({
        where: { authorId: { in: Array.from(ids) } },
        include: { subscriber: true },
      });
      return ids.map((id) =>
        subscriptions.filter((sub) => sub.authorId === id).map((sub) => sub.subscriber),
      );
    }),
  };
};
