# Third-party software in `vendor/tesseract/`

FuelUp self-hosts the files below so that label scanning works offline and no code is loaded from an outside server. They are unmodified copies of the published npm packages and match the jsDelivr CDN copies byte for byte (SHA-256 checked on 27 Nov 2026).

| File | Source package | Version | License | License file |
|---|---|---|---|---|
| `tesseract.min.js` | tesseract.js | 5.1.1 | Apache-2.0 | `licenses/tesseract.js-LICENSE.md`, `licenses/tesseract.min.js.LICENSE.txt` |
| `worker.min.js` | tesseract.js | 5.1.1 | Apache-2.0 | `licenses/tesseract.js-LICENSE.md`, `licenses/worker.min.js.LICENSE.txt` |
| `tesseract-core-simd-lstm.wasm.js` | tesseract.js-core | 5.1.1 | Apache-2.0 | `licenses/tesseract.js-core-LICENSE.txt` |
| `tesseract-core-lstm.wasm.js` | tesseract.js-core | 5.1.1 | Apache-2.0 | `licenses/tesseract.js-core-LICENSE.txt` |
| `eng.traineddata.gz` | @tesseract.js-data/eng (`4.0.0_best_int`) | 1.0.0 | MIT (package); model data from Tesseract OCR's tessdata, Apache-2.0 | see below |

SHA-256:
```
a8e29918d098b2b06e1012bdaeffb4aec0445c5d5654709023e0bd1f442a80e8  tesseract.min.js
aca1229639fc9907d86f96e825955a2b7c5716d17f3bc3acd71f9c7ab66181fc  worker.min.js
ce20eda9533cbed1e6c2b4276fbae1e0adc61b6754b5513084be601787b457cf  tesseract-core-simd-lstm.wasm.js
8f04aa0cc81e7bde33f80e92fa01a7a665f0b4884d098acf5de9c7104a11dfaa  tesseract-core-lstm.wasm.js
45b4cb346724ac1774f1c36f42f182b887bcdb28ebe63e6fff90ac41f3fcff91  eng.traineddata.gz
```

## JavaScript dependencies bundled into `tesseract.min.js` / `worker.min.js`

| Package | License | License file |
|---|---|---|
| wasm-feature-detect | Apache-2.0 | `licenses/wasm-feature-detect-LICENSE.txt` |
| idb-keyval | Apache-2.0 | `licenses/idb-keyval-LICENSE.txt` |
| regenerator-runtime | MIT | `licenses/regenerator-runtime-LICENSE.txt` |
| zlibjs | MIT | `licenses/zlibjs-LICENSE.txt` |
| is-url | MIT | `licenses/is-url-LICENSE.txt` |
| is-electron | MIT | `licenses/is-electron-LICENSE.txt` |
| bmp-js | MIT | `licenses/bmp-js-LICENSE.txt` |
| buffer, ieee754 (Feross Aboukhadijeh) | MIT / BSD-3-Clause | notices preserved in `licenses/*.min.js.LICENSE.txt` |

## Native libraries compiled into the WebAssembly core

`tesseract.js-core` is the Tesseract OCR engine compiled to WebAssembly. Inspecting the binary shows that it also contains code from these libraries:

| Library | License | Upstream |
|---|---|---|
| Tesseract OCR | Apache-2.0 | https://github.com/tesseract-ocr/tesseract |
| Leptonica | BSD-2-Clause-style (Leptonica license) | http://www.leptonica.org/about-the-license.html |
| libjpeg (Independent JPEG Group) | IJG License | https://www.ijg.org |
| libtiff | libtiff License (BSD-like) | https://libtiff.gitlab.io/libtiff/ |
| libwebp | BSD-3-Clause | https://chromium.googlesource.com/webm/libwebp |

The published `tesseract.js-core` npm package ships only its Apache-2.0 `LICENSE`, and it is reproduced here unchanged. All of the libraries above use permissive licenses: redistribution is allowed with attribution, and no fees or source-disclosure obligations apply to FuelUp.

## Language model

`eng.traineddata.gz` is the English "best (integer)" LSTM model from the Tesseract OCR project's `tessdata_best` repository (Apache-2.0), repackaged on npm as `@tesseract.js-data/eng` (MIT).
