import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
} from "@apollo/client";

const httpLink = new HttpLink({
  uri: "/graphql",
  fetchOptions: {
    mode: "cors",
  },
});

const loggingLink = new ApolloLink((operation, forward) => {
  console.log("GraphQL Request:", operation.operationName);
  return forward(operation).map((result) => {
    console.log("GraphQL Response:", result);
    return result;
  });
});

export const apolloClient = new ApolloClient({
  link: new ApolloLink((operation, forward) => {
    console.log(`Request: ${operation.operationName}`);
    return forward(operation).map((result) => {
      console.log(`Response: ${operation.operationName}`, result);
      return result;
    });
  }).concat(httpLink),
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          users: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
        },
      },
    },
  }),
});
