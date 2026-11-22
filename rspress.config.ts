import * as path from 'node:path';
import { defineConfig } from '@rspress/core';
import { pluginSass } from '@rsbuild/plugin-sass';
import { pluginPreview } from '@rspress/plugin-preview';
import { pluginPlayground } from '@rspress/plugin-playground';
import pluginFileTree from 'rspress-plugin-file-tree';
import {
  transformerNotationDiff,
  transformerNotationErrorLevel,
  transformerNotationFocus,
  transformerNotationHighlight,
  transformerRemoveNotationEscape,
} from '@shikijs/transformers';

export default defineConfig({
  base: '/rspress-russian/',
  root: path.join(__dirname, 'docs'),
  title: 'Rspress по-русски',
  description: 'Документация Rspress на русском языке',
  lang: 'ru',
  icon: '/rspress-icon.png',
  logo: {
    light: '/rspress-light-logo.png',
    dark: '/rspress-dark-logo.png',
  },
  markdown: {
    shiki: {
      langs: [
        'markdown',
        'mdx',
        'tsx',
        'json',
        'bash',
        'yaml',
        'ts',
        'js',
        'css',
        'html',
      ],
      transformers: [
        transformerNotationDiff(),
        transformerNotationErrorLevel(),
        transformerNotationHighlight(),
        transformerNotationFocus(),
        transformerRemoveNotationEscape(),
      ],
    },
    link: {
      checkDeadLinks: {
        excludes: ['/og-image.png', '/llms-full.txt'],
      },
    },
  },
  plugins: [
    pluginPreview(),
    pluginPlayground(),
    pluginFileTree(),
  ],
  builderConfig: {
    output: {
      module: true,
    },
    splitChunks: {
      cacheGroups: {
        // Avoid duplicating the global FileTree component in route chunks.
        fileTree: {
          chunks: 'async',
          enforce: true,
          name: 'file-tree',
          test: /rspress-plugin-file-tree/,
        },
      },
    },
    plugins: [pluginSass()],
    resolve: {
      alias: {
        '@components': './components',
        '@fragments': './fragments',
      },
    },
    html: {
      tags: [
        {
          tag: 'script',
          children: `(function (c, l, a, r, i, t, y) {
            c[a] =
              c[a] ||
              function () {
                (c[a].q = c[a].q || []).push(arguments);
              };
            t = l.createElement(r);
            t.async = 1;
            t.src = 'https://www.clarity.ms/tag/' + i;
            y = l.getElementsByTagName(r)[0];
            y.parentNode.insertBefore(t, y);
          })(window, document, 'clarity', 'script', 'vj4rshcfur')`,
        },
      ],
    },
  },
  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/web-infra-dev/rspress',
      },
    ],
    editLink: {
      docRepoBaseUrl:
        'https://github.com/dragomano/rspress-russian/tree/main/docs',
    },
    footer: {
      message:
        '<p>Лицензия: MIT для кода, CC BY-NC-SA 4.0 для контента.</p>',
    },
  },
});
