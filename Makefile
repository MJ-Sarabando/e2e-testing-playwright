# Makefile for E2E Testing with Playwright

.PHONY: help install test test-headed test-debug test-ui clean lint format docker-build docker-test

help:
	@echo "Available commands:"
	@echo "  install        - Install dependencies and browsers"
	@echo "  test          - Run all tests"
	@echo "  test-headed   - Run tests in headed mode"
	@echo "  test-debug    - Run tests in debug mode"
	@echo "  test-ui       - Run tests with UI mode"
	@echo "  lint          - Run ESLint"
	@echo "  format        - Format code with Prettier"
	@echo "  clean         - Clean test artifacts"
	@echo "  docker-build  - Build Docker image"
	@echo "  docker-test   - Run tests in Docker"

install:
	npm ci
	npx playwright install --with-deps

test:
	npm test

test-headed:
	npm run test:headed

test-debug:
	npm run test:debug

test-ui:
	npm run test:ui

lint:
	npm run lint

format:
	npm run format

clean:
	rm -rf test-results/
	rm -rf playwright-report/

docker-build:
	docker build -t e2e-playwright .

docker-test:
	docker-compose run --rm playwright-tests
