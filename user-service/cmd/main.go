// package main - for local

// import (
// 	"log"

// 	"github.com/gin-gonic/gin"
// 	"gorm.io/driver/postgres"
// 	"gorm.io/gorm"

// 	"user-service/config"
// 	"user-service/models"
// 	"user-service/repository"
// 	"user-service/services"
// 	"user-service/handlers"
// 	"user-service/middlewares"
// )

// func main() {

// 	// Load environment variables
// 	config.LoadEnv()

// 	// Database connection
// 	dsn := config.GetEnv("DB_URL")
// 	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
// 	if err != nil {
// 		log.Fatal("DB connection failed")
// 	}

// 	// Auto migrate user model
// 	db.AutoMigrate(&models.User{})

// 	// Dependency injection
// 	repo := &repository.UserRepository{DB: db}
// 	service := &services.UserService{Repo: repo}
// 	handler := &handlers.UserHandler{Service: service}

// 	// Initialize Gin
// 	r := gin.Default()

// 	// Public routes
// 	r.GET("/health", func(c *gin.Context) {
// 		c.JSON(200, gin.H{
// 			"status": "ok",
// 		})
// 	})

// 	r.POST("/register", handler.Register)
// 	r.POST("/login", handler.Login)

// 	// Protected routes
// 	protected := r.Group("/api")
// 	protected.Use(middlewares.AuthMiddleware())
// 	{
// 		protected.GET("/protected", func(c *gin.Context) {
// 			c.JSON(200, gin.H{
// 				"message": "You are authorized",
// 			})
// 		})
// 	}

// 	// Start server
// 	r.Run(":8081")
// }

//----------//
// for Docker

package main

import (
	"log"

	"github.com/gin-gonic/gin"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"

	"user-service/config"
	"user-service/models"
	"user-service/repository"
	"user-service/services"
	"user-service/handlers"
	"user-service/middlewares"
)

func main() {

	config.LoadEnv()

	dsn := config.GetEnv("DB_URL")

	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("DB connection failed")
	}

	db.AutoMigrate(&models.User{})

	repo := &repository.UserRepository{DB: db}
	service := &services.UserService{Repo: repo}
	handler := &handlers.UserHandler{Service: service}

	r := gin.Default()

	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok"})
	})

	r.POST("/register", handler.Register)
	r.POST("/login", handler.Login)

	protected := r.Group("/api")
	protected.Use(middlewares.AuthMiddleware())
	{
		protected.GET("/protected", func(c *gin.Context) {
			c.JSON(200, gin.H{"message": "You are authorized"})
		})
	}

	r.Run(":8081")
}
