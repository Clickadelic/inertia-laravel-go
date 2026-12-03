<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

## About Laravel

Laravel for Go is a full-stack web framework built for ambitious applications. We believe building software should be a productive, rewarding experience from day one. Laravel gives you everything you need out of the box by handling the foundational pieces of modern web development, such as:

- [Simple, fast routing engine](https://laravel.com/go/docs/routing).
- Expressive [request validation](https://laravel.com/go/docs/validation).
- Multiple back-ends for [session](https://laravel.com/go/docs/session) and [cache](https://laravel.com/go/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/go/docs/models).
- Database agnostic [schema migrations](https://laravel.com/go/docs/migrations).
- [Robust background job processing](https://laravel.com/go/docs/queues).
- [Concurrent task management](https://laravel.com/go/docs/tasks).
- [Durable, fault-tolerant workflows](https://laravel.com/go/docs/workflows).
- [Real-time event broadcasting](https://laravel.com/go/docs/broadcasting).
- Modern full-stack frontend integration with [Inertia](https://laravel.com/go/docs/inertia).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel for Go has extensive and thorough [documentation](https://laravel.com/go/docs), making it a breeze to get started with the framework. If you're new to Laravel for Go, start with the [installation guide](https://laravel.com/go/docs/installation).

## Local development with SQLite

Set `DATABASE_URL=sqlite:storage/database.sqlite` in `.env`, then run `laravel migrate` and `laravel dev`. SQLite creates the database file automatically. PostgreSQL remains supported if you configure its connection URL instead.

## Running with Docker and MySQL

Install Docker Engine and Docker Compose on the other machine, then copy or clone this project there. This is a standalone Compose stack; it does not depend on other Docker projects. It builds the frontend and Go application and runs MySQL, migrations, the web server, a queue worker, and the scheduler.

1. Copy `.env.docker.example` to `.env.docker`. Set different, long random alphanumeric values for `MYSQL_PASSWORD` and `MYSQL_ROOT_PASSWORD`. Alphanumeric passwords avoid URL-encoding issues in the database connection string.
2. Build the image and generate an application key:

   ```sh
   docker compose --env-file .env.docker build
   docker compose --env-file .env.docker run --rm --no-deps app key:generate --show
   ```

3. Copy the printed key, including `base64:`, into `APP_KEY` in `.env.docker`. Keep this file and key secret and back them up; changing the key makes existing encrypted data unreadable.
4. Start the stack:

   ```sh
   docker compose --env-file .env.docker up -d
   docker compose --env-file .env.docker logs -f
   ```

Open <http://localhost:8000>. Migrations run automatically before the app and background processes start. MySQL is not exposed on the host. The web port binds to `127.0.0.1` by default; to access it from another device, set `APP_BIND_ADDRESS=0.0.0.0`, adjust `APP_URL` to the reachable address, and use a firewall and HTTPS as appropriate. Set `APP_PORT` to change the host port and update `APP_URL` to match.

To deploy changes, copy the updated project to the machine and run `docker compose --env-file .env.docker up -d --build`. Run `docker compose --env-file .env.docker down` to stop it. MySQL data and application storage persist in Docker volumes; back up both volumes and `.env.docker` before moving machines. Do not use `down -v` unless you intend to delete those volumes. MySQL initializes its credentials only on first creation, so editing passwords later does not change existing database accounts.

The Docker stack starts with a new MySQL database; it does not import an existing SQLite or PostgreSQL database.

### Docker development

For hot reload, start the stack with the development override:

```sh
docker compose --env-file .env.docker -f compose.yaml -f compose.dev.yaml up -d --build
```

Open <http://localhost:8000>. Changes under `resources/js` and `resources/css` update through Vite without rebuilding. Changes to Go files and embedded HTML views automatically restart the app, queue worker, and scheduler; refresh the page after the app restarts. Database migrations must still be run explicitly after adding one. Rebuild the development images after changing frontend dependencies. The Vite server is available only on localhost. This override enables debug mode, so do not expose the app to an untrusted network.

Run new migrations with:

```sh
docker compose --env-file .env.docker -f compose.yaml -f compose.dev.yaml run --rm app go run . migrate
```

To return to the production-style stack, run:

```sh
docker compose --env-file .env.docker -f compose.yaml -f compose.dev.yaml down
docker compose --env-file .env.docker up -d --build
```

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

Laravel for Go is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
