# Komorebi reader

An original React Native interface, rendered on macOS with React Native for Web and a native WebKit host. The original sample stories and SVG illustrations are placeholders. No third-party content provider is bundled.

## Build and launch

Restore dependencies with `npm ci`, then run `npm run build`. The small Cargo launcher builds the existing React Native interface through Node/esbuild and the native host through Swift. It provides the executable Craft Anything discovers in target/debug. The macOS package is emitted in dist/mac-arm64. The launcher forwards all arguments to the packaged host, including its local-network configuration. `npm run desktop` opens the reader without starting a development server.

`npm run desktop -- --screenshot shots/now.png` opens without activating the app, renders about 120 frames, saves a PNG and exits. A twelve-second fallback handles background drawing throttling. Normal launches activate the window as usual.

## Reader

Discovery, title/creator/genre search, saved sample library, history, chapter selection, paged/vertical reading, zoom, light/dark canvas and keyboard navigation are implemented. Local image import sorts filenames numerically; imports last for the reading session. The sample catalog reuses original illustrative panels. CBZ/CBR/PDF comic archives are not implemented. Source chapters open in the reader but are not added to the sample library/history.

## Multiple extension formats

Open **Extensions** in the sidebar. JSON, JSON5 (including comments and trailing commas), and YAML source/repository documents work directly. File import validates document content rather than requiring a .json filename. Hosted repository and catalog links support the same document formats over HTTPS. Documents must follow the Komorebi source schema: different plugin schemas are not interchangeable just because their file suffix matches.

Install **Komorebi sample collection** to try the full offline flow. In **Sources**, choose Browse, select a story, and read a chapter. Source installation, repository definitions, enable/disable settings and explicit updates persist on the device. Repository refresh discovers updates; choosing Update installs them. Removing a direct repository preserves already installed sources.

### APK/JAR compatibility engine

Use **Compatibility** to connect to a running Suwayomi 2.3+ server. It can be local (for example the address shown by your Suwayomi installation) or an HTTPS server. The server is not bundled, installed or started automatically. HTTP is allowed only for loopback addresses: localhost, 127.0.0.1 or ::1. Only the server URL is saved. This connection currently expects a server granting this client access without a login; authenticated servers need an authentication adapter.

The adapter implements server-backed extension/source lists, engine repository addition/removal, refresh, install/update/uninstall, APK/JAR file upload (up to 20 MB), catalog search with pagination, chapter listing, and chapter-page handoff to the reader. Selecting an APK/JAR does not upload or execute it: connect, then choose **Install selected package**. The selected server validates and executes the package using its Android compatibility engine. Exact compatibility depends on its supported extension API and each source.

Other extension families, including unrelated JavaScript plugins and native binaries, still require their own runtimes. They are not evaluated or falsely reported as installed. Errors and engine permission/authentication requirements are shown explicitly.

References: [Suwayomi compatibility](https://github.com/Suwayomi/Suwayomi-Server), [extension setup](https://github.com/Suwayomi/Suwayomi-Server/wiki/Getting-Extensions), [GraphQL API](https://github.com/Suwayomi/Suwayomi-Server/blob/master/CONTRIBUTING.md#api), and the [published client schema](https://github.com/Suwayomi/Suwayomi-VUI/blob/main/schema.graphql).

### Direct document schema

Templates in examples/ include JSON, JSON5 and YAML; their example.org image links are placeholders. Repository documents contain `format: "komorebi-repository"`, `version: 1`, `name`, and `extensions`. Each source has `id`, `name`, semantic `version` (such as `1.0.0`), optional `lang` and `description`, and either an inline `catalog` or a `catalogUrl`. A catalog is a story array or an object containing `stories`. Stories have `id`, `title`, optional creator/description/cover and `chapters`; chapters have `id`, `title`, and ordered image `pages`. Hosted documents may use relative HTTPS image links; imported documents require absolute links.

The native host uses an ephemeral URLSession without shared login cookies. Engine requests cannot redirect to a different origin. Browser previews require cross-origin access. Source documents/responses are limited to 5 MB; YAML alias expansion is bounded. Unsupported protocols, executable text, invalid manifests and malformed uploads are rejected. No downloaded plugin code executes in the React Native renderer.

## Verification

`npm test` covers direct source models, formats, endpoint validation, upload serialization, native request forwarding, engine operations, source pagination, large IDs, chapter handoff, failures and persistence. These tests use fixtures and mocked network responses. The build and standard desktop screenshot checks pass. No live Suwayomi server or third-party extension was supplied, so real APK/JAR execution and third-party source behavior remain unverified. Other operating systems, authenticated engines and full interactive browser automation are also unverified.
