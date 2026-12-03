package routes

import (
	"net/http"

	goauth "go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/middleware"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/auth"
	"app/handlers/dashboard"
	"app/handlers/registrations"
	"app/handlers/sessions"
	"app/handlers/welcome"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", welcome.Show)
	route.Middleware(goauth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Get("/auth/login", auth.Login).Name("login")
		route.Post("/auth/login", sessions.Store).
			Middleware(middleware.ThrottlePerMinute(5).WithBucket("login"))
		route.Get("/auth/register", auth.Register)
		route.Post("/auth/register", registrations.Store).
			Middleware(middleware.ThrottlePerMinute(5).WithBucket("register"))
		route.Get("/auth/forgot-password", auth.ForgotPassword)
		route.Post("/auth/forgot-password", auth.ForgotPasswordPost).
			Middleware(middleware.ThrottlePerMinute(5).WithBucket("forgot-password"))
	})

	route.Middleware(goauth.Authenticate{}).Group(func(route *routing.Router) {
		route.Get("/dashboard", dashboard.Show).Name("dashboard")
		route.Post("/logout", sessions.Destroy)
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
