// package config  - for local

// import (
//     "log"
//     "os"
//     "github.com/joho/godotenv"
// )

// func LoadEnv() {
//     err := godotenv.Load()
//     if err != nil {
//         log.Fatal("Error loading .env file")
//     }
// }

// func GetEnv(key string) string {
//     return os.Getenv(key)
// }

//------------//
// for docker

package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

func LoadEnv() {
	err := godotenv.Load()
	if err != nil {
		log.Println(".env not found. Using system environment variables")
	}
}

func GetEnv(key string) string {
	value := os.Getenv(key)
	if value == "" {
		log.Fatalf("Environment variable %s not set", key)
	}
	return value
}
