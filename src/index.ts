import type types from '../types/index';
import { Remarkable } from 'remarkable';

/**
 * Register as a plugin by passing `remarkableSeo` to remarkable's `.use()`
 * method.
 * @param md
 * @param options
 */
const remarkableSeo = (md: Remarkable, options?: types.configOptions): void => {
  // Remarkable.
  const defaultOptions: types.defaultOptions = {
    'download': true,
    'image': [
      'title'
    ],
    'link': [
      'title'
    ]
  };
  const config = Object.assign({}, defaultOptions, options);

  if (config.image && config.image.includes('title')) {
    const defaultImageRender = md.renderer.rules.image;

    md.renderer.rules.image = (tokens: Remarkable.ImageToken[], idx: number, ...args: []) => {
      const token = tokens[idx];
      if (token && token.alt !== '' && token.title === '') {
        token.title = token.alt;
      }

      return defaultImageRender(tokens, idx, ...args);
    };
  }

  if (config.link && config.link.includes('title')) {
    const defaultLinkRender = md.renderer.rules.link_open;

    md.renderer.rules.link_open = (tokens: Remarkable.LinkOpenToken[], idx: number, ...args: []) => {
      const token = tokens[idx];
      if (token && token.title === '') {
        const linkContent = tokens[idx + 1] as Remarkable.ContentToken | undefined;
        if (linkContent && linkContent.type === 'text') {
          token.title = linkContent.content;
        }
      }

      return defaultLinkRender(tokens, idx, ...args);
    };
  }

  if (config.download) {
    const defaultLinkRender = md.renderer.rules.link_open;

    md.renderer.rules.link_open = (tokens: Remarkable.LinkOpenToken[], idx: number, ...args: []) => {
      let downloadAttr = false;
      const token = tokens[idx];
      if (token && token.title === 'download') {
        downloadAttr = true;
        const linkContent = tokens[idx + 1] as Remarkable.ContentToken | undefined;
        if (linkContent && linkContent.type === 'text') {
          token.title = linkContent.content;
        }
      }

      let result: string = defaultLinkRender(tokens, idx, ...args);
      if (downloadAttr) {
        result = result.replace('>', ' download>');
      }

      return result;
    };
  }
}

module.exports = remarkableSeo;
