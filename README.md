# Static Web CI

A small static website used to learn continuous integration with GitHub Actions and Docker.

## Project files

- `index.html`, `style.css`, `script.js`: the website
- `script.test.js`: a Node.js unit test for `greet()`
- `.github/workflows/ci.yml`: HTML validation, unit tests, build, and artifact upload on pushes and pull requests
- `.github/workflows/docker.yml`: builds and publishes Docker images for pushes to `main` and `v*` version tags
- `Dockerfile`: serves the site with nginx

## Run the checks locally

Requires Node.js 24 or later.

```sh
node --test script.test.js
npx --yes htmlhint "*.html"
```

## Configure Docker Hub publishing

Before publishing, create a Docker Hub personal access token with **Read & Write** permissions. In this repository, open **Settings → Secrets and variables → Actions** and add:

- Repository variable `DOCKERHUB_USERNAME` with your lowercase Docker Hub username
- Repository secret `DOCKERHUB_TOKEN` with the access token

Never commit the token to this repository. The Docker workflow publishes `latest` and the full commit SHA for pushes to `main`; pushing a Git tag such as `v1.0.0` also publishes that version tag.

## Local Docker run

```sh
docker build -t static-web .
docker run --rm -p 8080:80 static-web
```

Open <http://localhost:8080>.
