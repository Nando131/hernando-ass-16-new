"use client";

import React from "react";
import { Layout, Menu, theme } from "antd";
import "./globals.css";

const { Header, Sider, Content, Footer } = Layout;

export default function RootLayout({ children }) {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <html lang="en">
      <body>
        <Layout style={{ minHeight: "100vh" }}>
          {/* Header */}
          <Header
            style={{
              color: "white",
              fontSize: 20,
              textAlign: "center",
              background: "#001529",
            }}
          >
            My Ant Design Layout
          </Header>

          <Layout>
            {/* Sider */}
            <Sider
              width={200}
              style={{
                background: colorBgContainer,
              }}
            >
              <Menu
                mode="inline"
                defaultSelectedKeys={["1"]}
                style={{ height: "100%", borderRight: 0 }}
                items={[
                  { key: "1", label: "Home" },
                  { key: "2", label: "About" },
                  { key: "3", label: "Contact" },
                ]}
              />
            </Sider>

            {/* Content */}
            <Layout style={{ padding: "24px" }}>
              <Content
                style={{
                  background: colorBgContainer,
                  padding: 24,
                  borderRadius: borderRadiusLG,
                  minHeight: 280,
                }}
              >
                {children}
              </Content>

              {/* Footer */}
              <Footer style={{ textAlign: "center", marginTop: 24 }}>
                ©2025 Created by Hernando with Ant Design
              </Footer>
            </Layout>
          </Layout>
        </Layout>
      </body>
    </html>
  );
}
