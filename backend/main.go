package main

import (
  "github.com/gin-gonic/gin"
  "gorm.io/driver/sqlite"
  "gorm.io/gorm"
)

func main() {
  db, _ := gorm.Open(sqlite.Open("ecommerce.db"), &gorm.Config{})
  db.AutoMigrate(&User{}, &Item{}, &Cart{}, &Order{})

  r := gin.Default()
  r.GET("/", func(c *gin.Context) { c.JSON(200, gin.H{"message": "API running"}) })
  r.Run(":8080")
}

type User struct {
  gorm.Model
  Username string
  Password string
}

type Item struct {
  gorm.Model
  Name  string
  Price float64
}

type Cart struct {
  gorm.Model
  UserID uint
  Items  []Item `gorm:"many2many:cart_items;"`
}

type Order struct {
  gorm.Model
  CartID uint
}