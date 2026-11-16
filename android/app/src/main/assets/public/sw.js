/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "725b7b93ce8eafefa91016fd3a75c81d"
  }, {
    "url": "pwa-512x512.png",
    "revision": "14e9dac4de8f7076e9e25d271a359848"
  }, {
    "url": "pwa-192x192.png",
    "revision": "528f300e0006baac8e6e24925f5ec81f"
  }, {
    "url": "index.html",
    "revision": "87760c4c3762eb1f92615b4a49b619e1"
  }, {
    "url": "icon.svg",
    "revision": "b238d8681a9fac634fa4f5d22a71a360"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "b6ded4a4209bfeeebfd12d73497ac457"
  }, {
    "url": "assets/workbox-window.prod.es5-zd_v-k4h.js",
    "revision": null
  }, {
    "url": "assets/series_steel_cyber_1794747749725-CorPr1DL.jpg",
    "revision": null
  }, {
    "url": "assets/series_spring_nature_1794747750606-C6_O66Sq.jpg",
    "revision": null
  }, {
    "url": "assets/series_sintel_fantasy_1794747749434-BXTYcZ_B.jpg",
    "revision": null
  }, {
    "url": "assets/series_novelas_drama_1794757318843-DLpHG_k9.jpg",
    "revision": null
  }, {
    "url": "assets/series_mystery_noir_1794855978076--IqQugNr.jpg",
    "revision": null
  }, {
    "url": "assets/series_kids_racing_1794757320493-XcnWaA1y.jpg",
    "revision": null
  }, {
    "url": "assets/series_kids_llamas_1794756360883-RJaXo3B_.jpg",
    "revision": null
  }, {
    "url": "assets/series_kdrama_seoul_1794757319734-DAj-X1Tn.jpg",
    "revision": null
  }, {
    "url": "assets/series_classic_superhero_1794756363538-srarQ12T.jpg",
    "revision": null
  }, {
    "url": "assets/series_charge_action_1794747750309-IWsRTO8w.jpg",
    "revision": null
  }, {
    "url": "assets/series_anime_retro_1794757319083-Db0jRC3C.jpg",
    "revision": null
  }, {
    "url": "assets/series_anime_detective_1794855976829-DcTBvWk4.jpg",
    "revision": null
  }, {
    "url": "assets/series_anime_cyber_1794756359205-BEfMIY6P.jpg",
    "revision": null
  }, {
    "url": "assets/series_anime_adventure_1794756360990-CKrfzW-r.jpg",
    "revision": null
  }, {
    "url": "assets/series_action_classic_1794855978653-ZFUlBFH9.jpg",
    "revision": null
  }, {
    "url": "assets/index-DkJfytlR.js",
    "revision": null
  }, {
    "url": "assets/index-2Z55UHat.css",
    "revision": null
  }, {
    "url": "assets/hls-player-B7q31aV2.js",
    "revision": null
  }, {
    "url": "assets/hero_horizon_scifi_1794747748696-D7AqBYw7.jpg",
    "revision": null
  }, {
    "url": "assets/VideoPlayer-DJTe8WkE.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "b6ded4a4209bfeeebfd12d73497ac457"
  }, {
    "url": "icon.svg",
    "revision": "b238d8681a9fac634fa4f5d22a71a360"
  }, {
    "url": "pwa-192x192.png",
    "revision": "528f300e0006baac8e6e24925f5ec81f"
  }, {
    "url": "pwa-512x512.png",
    "revision": "14e9dac4de8f7076e9e25d271a359848"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "725b7b93ce8eafefa91016fd3a75c81d"
  }, {
    "url": "manifest.webmanifest",
    "revision": "ee6fcedf6c114bc4c79293ec1aa9cac6"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
