import { ThemeConfig } from 'antd';

const themeConfig: ThemeConfig = {
  token: {
    colorPrimary: '#1890ff',
    borderRadius: 4,
    colorBgContainer: '#fff',
  },
  components: {
    Modal: {
      padding: 24,
    },
    Table: {
      headerBg: '#fafafa',
    },
  },
};

export default themeConfig;