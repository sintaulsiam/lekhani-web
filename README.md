# Lekhani Web

Official product site and download hub for **Lekhani (লেখনী)** — a product by **Syntenium** — for Android, Linux, and Windows.

Live site: [sintaulsiam.github.io/lekhani-web](https://sintaulsiam.github.io/lekhani-web/)

## What's included

- **Interactive typing sandbox**: Try Lekhani Phonetic (LPS), classic Avro, and Probaho directly in the browser via the compiled Rust WASM engine.
- **Direct downloads**:
  - **Android**: Universal APK default, plus CPU-specific builds and SHA-256 checksums.
  - **Linux**: One-line distro auto-installer (`get.sh`) plus manual `.deb`, `.rpm`, `.pkg.tar.zst`, and `.tar.gz` links.
  - **Windows**: Standard installer (`.exe`) and portable `.zip`.
- **Searchable typing rules**: Quick reference for vowels, consonants, kars, and conjuncts.
- **Performance & privacy overview**: Clear breakdown of on-device execution and zero tracking.

## Local development

```bash
# Serve locally
npm run serve
# or
python3 -m http.server 3000

# Rebuild Tailwind CSS after editing src/input.css
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

## Related repos

- Desktop (Linux & Windows): [sintaulsiam/lekhani](https://github.com/sintaulsiam/lekhani)
- Android app: [sintaulsiam/lekhani-android](https://github.com/sintaulsiam/lekhani-android)
- Shared Rust engine: [sintaulsiam/lekhani-engine](https://github.com/sintaulsiam/lekhani-engine)

## License

GPL-3.0-or-later. © 2026 Syntenium / Sintaul Mahdi Siam ([@sintaulsiam](https://github.com/sintaulsiam)).
