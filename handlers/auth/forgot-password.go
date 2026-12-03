package auth

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

func ForgotPassword(r *web.Request) *web.Response {
	return inertia.Render("auth/forgot-password")
}

func ForgotPasswordPost(req *web.Request) *web.Response {
	// Handle forgot password logic here
	return web.Redirect("/auth/forgot-password")
}