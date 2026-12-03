FROM node:24-bookworm-slim AS frontend
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY vite.config.ts tsconfig.json ./
COPY resources ./resources
COPY public ./public
RUN npm run build

FROM golang:1.27-bookworm AS backend
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -o /app-bin .

FROM backend AS development
COPY --from=frontend /usr/local/bin/node /usr/local/bin/node
COPY --from=frontend /app/node_modules /opt/node_modules
RUN groupadd --system app && useradd --system --gid app --home-dir /app app \
    && chown -R app:app /go
ENV HOME=/tmp GOCACHE=/tmp/go-build
USER app

FROM debian:bookworm-slim AS runtime
WORKDIR /app
RUN groupadd --system app && useradd --system --gid app --home-dir /app app \
    && mkdir -p storage/app/private storage/app/public storage/framework/sessions storage/logs \
    && chown -R app:app storage
COPY --from=backend /app-bin /app/app
COPY --from=frontend /app/public /app/public
USER app
EXPOSE 8000
ENTRYPOINT ["/app/app"]
