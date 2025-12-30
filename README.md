# Go Server

located under `/server`

uses https://github.com/swaggest/rest with is a module for building RESTful APIs in Go (i just used it for simple demo).

which uses https://github.com/swaggest/openapi-go under the hood, If you have your own method of building APIs, you can use this library directly to document your APIs.

## 1. Install the dependencies
i dont know how, lol

## 2. Starting the Server
```shell
cd ./server
go run main.go
```
Starts on port 8011

When the server is running, you can access the API spec doc at http://localhost:8011/spec, you will also notice that on start the spec.json file is generated.

# Typescript WebApp

located under `/web`

this is just a vuejs web app that uses vite to bundle the app, it has a greeter box that when an input is entered, it will send the request to the go server. then shows the response.

## 1. Generating our types
you can either use a remote spec.json file or use a local spec.json file. this generated file is safe to be committed to the repo, and is recommended to be committed.

### Local Schema
```shell
npx openapi-typescript ./server/spec.json -o ./web/spec.d.ts
```
### Remote Schema
```shell
npx openapi-typescript http://localhost:8011 -o ./web/spec.d.ts
```


## 2. Developing the Web App
```shell
cd ./web
pnpm install
pnpm run dev
```
Starts on port 5173
