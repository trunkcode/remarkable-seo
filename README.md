![remarkable-seo](https://raw.githubusercontent.com/trunkcode/remarkable-seo/main/.github/assets/banner.png)

Remarkable plugin that adds titles to links and images, and a download attribute to links marked as downloads.

[![NPM version][npm-image]][npm-url]
[![Downloads][downloads-image]][npm-url]
[![CI][ci-image]][ci-url]
[![jsDelivr hits][jsdelivr-image]][jsdelivr-url]

## Install

Via `npm`

```bash
npm install remarkable-seo --save-dev
```

Via `Yarn`

```bash
yarn add remarkable-seo --dev
```

## Usage

```javascript
import { Remarkable } from 'remarkable';
import remarkableSeo from 'remarkable-seo';

const md = new Remarkable();

const testString = `Add 'title' attribute on link and image where missing.

Links to test Title:

* [Example](http://example.com)
* [Google](https://google.com)
* [Facebook](https://facebook.com "Facebook page")

Attached images:

1. ![Minion](https://octodex.github.com/images/minion.png)
1. ![Manufacturetocat](https://octodex.github.com/images/manufacturetocat.png)
1. ![Stormtroopocat](https://octodex.github.com/images/stormtroopocat.jpg "The Stormtroopocat")
`;

md.use(remarkableSeo);
console.log(md.render(testString));
```

### With CommonJS

```javascript
const { Remarkable } = require('remarkable');
const remarkableSeo = require('remarkable-seo');
const md = new Remarkable();

const testString = `Add 'title' attribute on link and image where missing.

Links to test Title:

* [Example](http://example.com)
* [Google](https://google.com)
* [Facebook](https://facebook.com "Facebook page")
* [Download Minion](https://octodex.github.com/images/minion.png "download")

Attached images:

1. ![Minion](https://octodex.github.com/images/minion.png)
1. ![Manufacturetocat](https://octodex.github.com/images/manufacturetocat.png)
1. ![Stormtroopocat](https://octodex.github.com/images/stormtroopocat.jpg "The Stormtroopocat")
`;

md.use(remarkableSeo);
console.log(md.render(testString));
```

### With Docusaurus `v1`

```javascript
const remarkableSeo = require('remarkable-seo');
const siteConfig = {
  ...

  markdownPlugins: [
    function (md) {
      remarkableSeo(md);
    }
  ]

  ...
}
```

[npm-image]: https://img.shields.io/npm/v/remarkable-seo.svg
[npm-url]: https://www.npmjs.com/package/remarkable-seo
[downloads-image]: https://img.shields.io/npm/dm/remarkable-seo.svg

[ci-url]: https://github.com/trunkcode/remarkable-seo/actions/workflows/ci.yml
[ci-image]: https://github.com/trunkcode/remarkable-seo/actions/workflows/ci.yml/badge.svg

[jsdelivr-image]: https://img.shields.io/jsdelivr/npm/hm/remarkable-seo
[jsdelivr-url]: https://www.jsdelivr.com/package/npm/remarkable-seo
