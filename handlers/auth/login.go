package auth

import (
	laravel "go.laravel.com"
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

func Login(r *web.Request) *web.Response {
	return inertia.Render("auth/login", inertia.Props{"laravelVersion": laravel.Version})
}