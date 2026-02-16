package services

import (
    "errors"
    "golang.org/x/crypto/bcrypt"
    "user-service/models"
    "user-service/repository"
)

type UserService struct {
    Repo *repository.UserRepository
}

func (s *UserService) Register(name, email, password string) error {
    hashed, _ := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)

    user := models.User{
        Name:     name,
        Email:    email,
        Password: string(hashed),
    }

    return s.Repo.Create(&user)
}

func (s *UserService) Login(email, password string) (*models.User, error) {
    user, err := s.Repo.FindByEmail(email)
    if err != nil {
        return nil, errors.New("invalid credentials")
    }

    err = bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(password))
    if err != nil {
        return nil, errors.New("invalid credentials")
    }

    return user, nil
}
