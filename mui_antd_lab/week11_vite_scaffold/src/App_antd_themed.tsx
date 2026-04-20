import * as React from 'react';
import { ConfigProvider, theme as antdTheme, Alert, Tabs } from 'antd';
import LoginAntD from './AntD_Login';
import TableDemoAntD from './AntD_TableDemo';

// Stretch Goal B: token-tuned theme for improved Lighthouse contrast scores
const highContrastTheme = {
  token: {
    colorPrimary: '#0958d9',        // WCAG AA-compliant blue on white
    colorText: '#0a0a0a',           // near-black for maximum contrast ratio (~17:1)
    colorTextSecondary: '#333333',
    colorBgBase: '#ffffff',
    colorBgContainer: '#ffffff',
    fontSize: 15,                   // slightly larger base size aids readability
    borderRadius: 6,
    colorLink: '#0040b0',
  },
  algorithm: antdTheme.defaultAlgorithm,
};

export default function App_antd_themed() {
  return (
    <ConfigProvider theme={highContrastTheme}>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: 16 }}>
        <Alert
          message="AntD Theme Tokens — High Contrast"
          description={
            <>
              Tokens tuned for Lighthouse Accessibility: <strong>colorText #0a0a0a</strong> (~17:1 contrast),{' '}
              <strong>colorPrimary #0958d9</strong> WCAG AA on white, <strong>fontSize 15px</strong>.
            </>
          }
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
        />
        <Tabs
          defaultActiveKey="login"
          items={[
            { key: 'login', label: 'Login (AntD)', children: <LoginAntD /> },
            { key: 'table', label: 'Table (AntD)', children: <TableDemoAntD /> },
          ]}
        />
      </div>
    </ConfigProvider>
  );
}

