import { GraphQLObjectType, GraphQLSchema } from 'graphql';
import { UserType } from './entities/user/user-type.t.';
import { MemberTypeType } from './entities/member-type/member-type.type.js';
import { PostType } from './entities/post/post.type.js';
import { ProfileType } from './entities/profile/profile.type.js';

const rootQuery = new GraphQLObjectType({
  name: 'Query',
  fields: {},
});

export const schema = new GraphQLSchema({
  types: [UserType, MemberTypeType, PostType, ProfileType],
  query: rootQuery,
});
