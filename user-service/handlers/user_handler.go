package handlers

import (
    "net/http"
    "github.com/gin-gonic/gin"
    "user-service/services"
    "user-service/utils"
)

type UserHandler struct {
    Service *services.UserService
}

func (h *UserHandler) Register(c *gin.Context) {
    var body struct {
        Name     string `json:"name"`
        Email    string `json:"email"`
        Password string `json:"password"`
    }

    c.BindJSON(&body)

    err := h.Service.Register(body.Name, body.Email, body.Password)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    c.JSON(http.StatusOK, gin.H{"message": "user created"})
}

func (h *UserHandler) Login(c *gin.Context) {
    var body struct {
        Email    string `json:"email"`
        Password string `json:"password"`
    }

    c.BindJSON(&body)

    user, err := h.Service.Login(body.Email, body.Password)
    if err != nil {
        c.JSON(http.StatusUnauthorized, gin.H{"error": "invalid credentials"})
        return
    }

    token, _ := utils.GenerateToken(user.ID)

    c.JSON(http.StatusOK, gin.H{"token": token})
}
