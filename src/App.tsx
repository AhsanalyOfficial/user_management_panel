import React from 'react';
import { ApolloProvider } from '@apollo/client';
import { ConfigProvider } from 'antd';
import { UsersPage } from '../src/pages/users/index';
import { apolloClient } from './app/providers/apollo';
import themeConfig from './shared/config/theme';

const App: React.FC = () => {
  console.log("hasjhfajshfkjashfkjahsfkjashfkjashfakjsf", UsersPage);
  return (
    <ApolloProvider client={apolloClient}>
      <ConfigProvider theme={themeConfig}>
        <UsersPage />
      </ConfigProvider>
    </ApolloProvider>
  );
};

export default App;