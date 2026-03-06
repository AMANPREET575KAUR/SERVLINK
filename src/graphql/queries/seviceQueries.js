import { gql } from "@apollo/client";

export const GET_SERVICES = gql`
  query {
    services {
      id
      title
      description
      price
    }
  }
`;