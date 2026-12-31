'use strict';

const { describe, it } = require('node:test');
const assert = require('assert');
const { Remarkable } = require('remarkable');
const remarkableSeo = require('../index');

const render = (markdown) => {
  const md = new Remarkable();
  md.use(remarkableSeo);

  return md.render(markdown).trim();
};

describe('Links and images in the same paragraph', () => {
  it('Link first: each gets its own title', () => {
    assert.strictEqual(
      render('[Example](http://example.com) ![Minion](minion.png)'),
      '<p><a href="http://example.com" title="Example">Example</a> <img src="minion.png" alt="Minion" title="Minion"></p>'
    );
  });

  it('Image first: each gets its own title', () => {
    assert.strictEqual(
      render('![Minion](minion.png) [Example](http://example.com)'),
      '<p><img src="minion.png" alt="Minion" title="Minion"> <a href="http://example.com" title="Example">Example</a></p>'
    );
  });

  it('Titles that are already set are kept', () => {
    assert.strictEqual(
      render('[Example](http://example.com "Home") ![Minion](minion.png "A minion") [Google](https://google.com)'),
      '<p><a href="http://example.com" title="Home">Example</a> <img src="minion.png" alt="Minion" title="A minion"> <a href="https://google.com" title="Google">Google</a></p>'
    );
  });
});

describe('`download` with other links in the same paragraph', () => {
  it('Only the link marked as a download gets the attribute (download first)', () => {
    assert.strictEqual(
      render('[Report](report.pdf "download") [Example](http://example.com)'),
      '<p><a href="report.pdf" title="Report" download>Report</a> <a href="http://example.com" title="Example">Example</a></p>'
    );
  });

  it('Only the link marked as a download gets the attribute (download second)', () => {
    assert.strictEqual(
      render('[Example](http://example.com) [Report](report.pdf "download")'),
      '<p><a href="http://example.com" title="Example">Example</a> <a href="report.pdf" title="Report" download>Report</a></p>'
    );
  });
});
