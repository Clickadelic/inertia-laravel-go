package feature_test

import (
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestAuthPagesRender(t *testing.T) {
	client := tests.New(t)

	client.Get("/auth/login").AssertOK().AssertTitle("Login | Laravel Go").AssertInertia("auth/login")
	client.Get("/auth/register").AssertOK().AssertTitle("Register | Laravel Go").AssertInertia("auth/register")
	client.Get("/auth/forgot-password").AssertOK().AssertTitle("Forgot Password | Laravel Go")
}

func TestDashboardTitle(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/dashboard").AssertOK().AssertTitle("Dashboard | Laravel Go")
}

func TestRegistrationAndLogout(t *testing.T) {
	client := tests.New(t)

	client.Post("/auth/register", url.Values{
		"name":                  {"Taylor"},
		"email":                 {"TAYLOR@example.com"},
		"password":              {"secure-password"},
		"password_confirmation": {"secure-password"},
	}).AssertRedirect("/dashboard").AssertAuthenticated()
	client.AssertDatabaseHas("users", db.Values{"name": "Taylor", "email": "taylor@example.com"})

	user, err := model.Query[models.User]().Where("email", "=", "taylor@example.com").First(client.Context())
	if err != nil {
		t.Fatal(err)
	}
	if !hash.Check("secure-password", user.Password) {
		t.Fatal("password was not hashed correctly")
	}
	client.Get("/dashboard").AssertOK().AssertInertia("Dashboard").AssertProp("name", "Taylor")
	client.Post("/logout", url.Values{}).AssertRedirect("/auth/login").AssertGuest()
	client.Get("/dashboard").AssertRedirect("/auth/login")
}

func TestLoginAndInvalidCredentials(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.From("/auth/login").Post("/auth/login", url.Values{"email": {user.Email}, "password": {"wrong-password"}}).
		AssertRedirectBackWithErrors("email").AssertGuest()
	client.Post("/auth/login", url.Values{"email": {user.Email}, "password": {"password"}}).
		AssertRedirect("/dashboard").AssertAuthenticatedAs(&user)
}

func TestRegistrationRejectsDuplicateEmailAndMismatchedPassword(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.From("/auth/register").Post("/auth/register", url.Values{
		"name":                  {"Taylor"},
		"email":                 {user.Email},
		"password":              {"secure-password"},
		"password_confirmation": {"different-password"},
	}).AssertRedirectBackWithErrors("email", "password").AssertGuest()
}
