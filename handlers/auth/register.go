package auth

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

func Register(r *web.Request) *web.Response {
	return inertia.Render("auth/register")
}