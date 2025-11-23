import { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { createGqlResponseSchema, gqlResponseSchema } from './schemas.js';
import { graphql, parse, validate } from 'graphql';
import { schema } from './schema.js';
import depthLimit from 'graphql-depth-limit';
import { createDataLoaders } from './data-loaders/data-loaders.js';

const plugin: FastifyPluginAsyncTypebox = async (fastify) => {
  const { prisma } = fastify;

  fastify.route({
    url: '/',
    method: 'POST',
    schema: {
      ...createGqlResponseSchema,
      response: {
        200: gqlResponseSchema,
      },
    },
    async handler(req) {
      const { query, variables } = req.body;
      const loaders = createDataLoaders(prisma);

      const validationErrors = validate(schema, parse(query), [depthLimit(5)]);
      if (validationErrors && validationErrors.length > 0) {
        return { errors: validationErrors };
      }

      return graphql({
        schema,
        source: query,
        contextValue: { prisma, loaders },
        variableValues: variables,
      });
    },
  });
};

export default plugin;
