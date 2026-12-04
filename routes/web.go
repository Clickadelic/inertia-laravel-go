package routes

import (
	"net/http"

	goauth "go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/head"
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
	route.Get("/", welcome.Show).WithHead(head.Head{Title: "Welcome"})
	route.Middleware(goauth.RedirectIfAuthenticated{}).Group(func(route *routing.Router) {
		route.Get("/auth/login", auth.Login).Name("login").WithHead(head.Head{Title: "Login"})
		route.Post("/auth/login", sessions.Store).
			Middleware(middleware.ThrottlePerMinute(5).WithBucket("login"))
		route.Get("/auth/register", auth.Register).WithHead(head.Head{Title: "Register"})
		route.Post("/auth/register", registrations.Store).
			Middleware(middleware.ThrottlePerMinute(5).WithBucket("register"))
		route.Get("/auth/forgot-password", auth.ForgotPassword).WithHead(head.Head{Title: "Forgot Password"})
		route.Post("/auth/forgot-password", auth.ForgotPasswordPost).
			Middleware(middleware.ThrottlePerMinute(5).WithBucket("forgot-password"))
	})

	route.Middleware(goauth.Authenticate{}).Group(func(route *routing.Router) {
		route.Get("/dashboard", dashboard.Show).Name("dashboard").WithHead(head.Head{Title: "Dashboard"})
		route.Post("/logout", sessions.Destroy)
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
