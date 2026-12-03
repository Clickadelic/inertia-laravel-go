package feature_test

import (
	"testing"

	"app/tests"
)

func TestAuthPagesRender(t *testing.T) {
	client := tests.New(t)

	client.Get("/auth/login").AssertOK().AssertInertia("auth/Login")
	client.Get("/auth/register").AssertOK().AssertInertia("auth/Register")
}
