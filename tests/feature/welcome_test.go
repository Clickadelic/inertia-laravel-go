package feature_test

import (
	"testing"

	laravel "go.laravel.com"

	"app/tests"
)

func TestTheWelcomePageRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/").AssertOK().AssertTitle("Welcome | Laravel Go").AssertInertia("welcome").AssertProp("laravelVersion", laravel.Version)
}

func TestMissingPageRendersError(t *testing.T) {
	client := tests.New(t)

	client.Get("/missing-page").AssertNotFound().AssertTitle("Not Found | Laravel Go").AssertInertia("error").AssertProp("error.status", 404)
}
