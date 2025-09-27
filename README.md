# 🔐 Secure Login App

App to demonstrate **secure authentication** using JWT.  
It simulates login with the **Reqres API**, securely stores tokens using **react-native-encrypted-storage**,  
and protects access to screens until the user logs in.

---

## ✨ Features

- **Login Screen** Login form with username and password
- **Secure Token Storage** with EncryptedStorage  
- **Auto-login** if token exists  
- **Logout** clear token and take user to login
- **Protected Home Screen** → only accessible after login  
- **Displays Username** 
- **Error Handling** with alerts  

---

## 📸 Screenshots

![alt text](<Screenshot 2025-09-27 at 1.32.14 PM.jpg>)  
![alt text](<Screenshot 2025-09-27 at 1.32.23 PM.jpg>)

---

## 📂 Project Structure

```
src/
 ├─ components/
 │   └─ LoadingScreen.tsx    # Shown while restoring auth state
 ├─ context/
 │   └─ AuthContext.tsx      # Auth provider, manages token + email
 ├─ navigation/
 │   └─ RootNavigator.tsx    # Handles conditional navigation
 ├─ screens/
 │   ├─ LoginScreen.tsx      # User login form
 │   └─ HomeScreen.tsx       # Protected screen with greeting + logout
 ├─ services/
 │   ├─ api.ts               # Axios instance + interceptor
 │   └─ authService.ts       # Login API request
 └─ types.ts                 # Shared type definitions
```


## 📖 How It Works

- Launch app → checks for stored token  
- If token exists → user is taken straight to **Home screen**  
- If not → shows **Login screen**  
- On login success → token is securely stored  
- On logout → token is cleared and user is redirected to login  

---


## 📄 License

This project is licensed under the **MIT License**.
