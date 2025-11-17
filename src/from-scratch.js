class Rectangle {
  
constructor(length, width){
  this.length = length
  this.width = width
}
  getArea(){
    return this.length * this.width
  }
  getPerimeter(){
    return this.length * 2 + this.width * 2
  }
  isSquare(){
    if(this.length !== this.width){
      return false
    } else {
      return true
    }
  }
}

class Vehicle {
 
  color = "black"
    constructor(type,capacity){
    this.type = type
    this.capacity = capacity
    this.passengers = []
}
    paint(newColor){
       return this.color = newColor
       
    }
    addPassenger(passenger){
     if (this.passengers.length >= this.capacity){
      return -1
     } else {
      this.passengers.push(passenger)
      return this.passengers.length
     }
    }
}

class PasswordManager {
  #password;

  constructor(password) {
    this.#password = password;
  }

  checkPassword(attempt) {
    return attempt === this.#password;
  }

  setPassword(oldPassword, newPassword) {
    if (oldPassword !== this.#password) {
      return false;
    }
    this.#password = newPassword;
    return true;
  }
}


class TodoList {
  #list = []
constractor (title){
this.title = title
this.item = item
}
  addItem(description){
    list.push($item)
    return list.length
    
}
  removeItem(description){
    for (let i = 0; i < list.length;i++){
      if(item[i] = list[i]){
        return list.slice(i,1)
      } else {
        return null
      }
    
    }
  }
  getItems(){
      return [...list]
  }
}

class BankAccount {

}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
