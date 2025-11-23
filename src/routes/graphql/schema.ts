import { GraphQLObjectType, GraphQLSchema } from 'graphql';
import { MemberTypeType } from './entities/member-type/member-type.type.js';
import { PostType } from './entities/post/post.type.js';
import { ProfileType } from './entities/profile/profile.type.js';
import { UserType } from './entities/user/user.type.js';
import { profileMutations, profileResolve } from './entities/profile/profile.resolver.js';
import { userMutations, userResolve } from './entities/user/user.resolver.js';
import { memberTypeResolve } from './entities/member-type/member-type.resolver.js';
import { postMutations, postResolve } from './entities/post/post.resolver.js';

const rootMutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    ...postMutations,
    ...profileMutations,
    ...userMutations,
  },
});

const rootQuery = new GraphQLObjectType({
  name: 'Query',
  fields: {
    ...memberTypeResolve,
    ...postResolve,
    ...profileResolve,
    ...userResolve,
  },
});

export const schema = new GraphQLSchema({
  types: [UserType, MemberTypeType, PostType, ProfileType],
  query: rootQuery,
  mutation: rootMutation,
});
