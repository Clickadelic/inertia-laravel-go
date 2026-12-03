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

FROM debian:bookworm-slim
WORKDIR /app
RUN groupadd --system app && useradd --system --gid app --home-dir /app app \
    && mkdir -p storage/app/private storage/app/public storage/framework/sessions storage/logs \
    && chown -R app:app storage
COPY --from=backend /app-bin /app/app
COPY --from=frontend /app/public /app/public
USER app
EXPOSE 8000
ENTRYPOINT ["/app/app"]
