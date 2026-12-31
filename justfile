dev: api
    npx docusaurus start --no-open

build: api
    npx docusaurus build
    npx pagefind

check: api
    npx tsc

api:
    npx docusaurus clean-api-docs dewey
    npx docusaurus gen-api-docs dewey

# Run `just generate` in ../dewey-audiobooks first. The code samples need a host, but the app's spec only has `/`.
openapi:
    sed 's|^- url: /$|- url: http://localhost:5959|' ../dewey-audiobooks/gen/openapi.yaml > openapi.yaml
