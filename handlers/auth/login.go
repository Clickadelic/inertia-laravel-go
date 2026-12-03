package auth

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

func Login(r *web.Request) *web.Response {
	return inertia.Render("auth/login")
}