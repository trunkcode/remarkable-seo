import { Remarkable } from 'remarkable';

declare function remarkableSeo(md: Remarkable, options?: remarkableSeo.configOptions): void;

declare namespace remarkableSeo {
  type imageOptions = [
    'title'
  ];

  type linkOptions = [
    'title'
  ];

  type configOptions = {
    download?: boolean;
    image?: imageOptions | [];
    link?: linkOptions | [];
  };

  type defaultOptions = {
    download: boolean;
    image: imageOptions;
    link: linkOptions;
  };
}

export = remarkableSeo;
