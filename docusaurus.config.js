const { themes } = require("prism-react-renderer");
const lightCodeTheme = themes.github;

// Original: https://github.com/dracula/visual-studio-code
const accessibleDarkTheme = {
  plain: {
    color: "#F8F8F2",
    backgroundColor: "#282A36",
  },
  styles: [
    {
      types: ["prolog", "constant", "builtin"],
      style: {
        color: "rgb(189, 147, 249)",
      },
    },
    {
      types: ["inserted", "function"],
      style: {
        color: "rgb(80, 250, 123)",
      },
    },
    {
      types: ["deleted"],
      style: {
        color: "rgb(255, 85, 85)",
      },
    },
    {
      types: ["changed"],
      style: {
        color: "rgb(255, 184, 108)",
      },
    },
    {
      types: ["punctuation", "symbol"],
      style: {
        color: "rgb(248, 248, 242)",
      },
    },
    {
      types: ["string", "char", "tag", "selector"],
      style: {
        color: "rgb(255, 121, 198)",
      },
    },
    {
      types: ["keyword", "variable"],
      style: {
        color: "rgb(189, 147, 249)",
        fontStyle: "italic",
      },
    },
    {
      types: ["comment"],
      style: {
        color: "#a8b6ed",
      },
    },
    {
      types: ["attr-name"],
      style: {
        color: "rgb(241, 250, 140)",
      },
    },
  ],
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  baseUrl: "/",
  favicon: "/img/favicon.ico",
  onBrokenLinks: "throw",
  organizationName: "guidepup",
  projectName: "guidepup.dev",
  tagline: "Screen reader automation library for testing",
  title: "Guidepup",
  trailingSlash: false,
  url: "https://www.guidepup.dev",

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  plugins: [
    [
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          {
            from: "/docs/example",
            to: "/docs/getting-started/real-world-example",
          },
          {
            from: "/docs/guides/automated-environment-setup",
            to: "/docs/guides/machine-setup",
          },
          {
            from: "/docs/intro",
            to: "/docs/introduction/what-is-guidepup",
          },
          {
            from: "/docs/release",
            to: "/docs/reference/release-notes",
          },
          {
            from: "/docs/support",
            to: "/docs/reference/support-matrix",
          },
          {
            from: "/docs/virtual",
            to: "/docs/virtual-screen-reader/introduction",
          },
        ],
      },
    ],
  ],

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl: "https://github.com/guidepup/guidepup.dev/tree/main/",
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      metadata: [
        {
          name: "keywords",
          content:
            "Guidepup, screen reader, accessibility, a11y, NVDA, Orca, VoiceOver, testing, automation",
        },
      ],
      image: "/img/logo.png",
      colorMode: {
        defaultMode: "dark",
        disableSwitch: true,
      },
      navbar: {
        title: "Guidepup",
        logo: {
          alt: "Guidepup Logo",
          src: "/img/logo.png",
        },
        items: [
          {
            type: "doc",
            docId: "introduction/what-is-guidepup",
            position: "left",
            label: "Docs",
          },
          {
            type: "doc",
            docId: "api/class-guidepup",
            position: "left",
            label: "API",
          },
          {
            href: "https://github.com/guidepup/guidepup",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Docs",
            items: [
              {
                label: "Introduction",
                to: "/docs/introduction/what-is-guidepup",
              },
              {
                label: "Getting Started",
                to: "/docs/getting-started",
              },
              {
                label: "Virtual Screen Reader",
                to: "/docs/virtual-screen-reader/introduction",
              },
              {
                label: "API Reference",
                to: "/docs/api/class-guidepup",
              },
            ],
          },
          {
            title: "Community",
            items: [
              {
                label: "Twitter",
                href: "https://twitter.com/craigmorten",
              },
              {
                label: "GitHub Issues",
                href: "https://github.com/guidepup/guidepup/issues",
              },
            ],
          },
          {
            title: "GitHub",
            items: [
              {
                label: "@guidepup/setup",
                href: "https://github.com/guidepup/setup",
              },
              {
                label: "@guidepup/guidepup",
                href: "https://github.com/guidepup/guidepup",
              },
              {
                label: "@guidepup/playwright",
                href: "https://github.com/guidepup/guidepup-playwright",
              },
              {
                label: "ghcr.io/guidepup/guidepup",
                href: "https://github.com/guidepup/guidepup-docker/pkgs/container/guidepup",
              },
              {
                label: "@guidepup/virtual-screen-reader",
                href: "https://github.com/guidepup/virtual-screen-reader",
              },
              {
                label: "@guidepup/jest",
                href: "https://github.com/guidepup/jest",
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Craig Morten.`,
      },
      prism: {
        additionalLanguages: ["bash"],
        theme: lightCodeTheme,
        darkTheme: accessibleDarkTheme,
      },
    }),
};

module.exports = config;
