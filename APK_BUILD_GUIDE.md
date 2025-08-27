# 📱 APK Build Guide for Pakistan Skill Connect

This guide will help you build an Android APK from your React web application using Capacitor.

## ✅ Current Status

- ✅ **Capacitor configured** with valid App ID: `com.pakistanskillconnect.app`
- ✅ **Android platform added** successfully
- ✅ **Web app built** and synced with Capacitor
- ✅ **Android project created** in `/android` folder

## 🛠️ Prerequisites for APK Building

To build the APK, you need one of the following setups:

### Option 1: Android Studio (Recommended)
1. **Download and install Android Studio** from [developer.android.com](https://developer.android.com/studio)
2. **Install Android SDK** (usually included with Android Studio)
3. **Set up environment variables**:
   - `ANDROID_HOME` pointing to your Android SDK location
   - `JAVA_HOME` pointing to your JDK installation

### Option 2: Command Line Tools Only
1. **Install Java Development Kit (JDK 11 or higher)**
2. **Download Android Command Line Tools**
3. **Set environment variables** for `ANDROID_HOME` and `JAVA_HOME`

## 🚀 Building the APK

### Method 1: Using Android Studio (Easiest)

1. **Open the Android project**:
   ```bash
   npm run cap:open:android
   ```
   Or manually open the `/android` folder in Android Studio

2. **In Android Studio**:
   - Wait for Gradle sync to complete
   - Go to `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
   - The APK will be generated in `android/app/build/outputs/apk/debug/`

### Method 2: Command Line (Requires Java/Android SDK)

1. **Build the APK directly**:
   ```bash
   npm run build:apk
   ```

2. **Or step by step**:
   ```bash
   # Build the web app
   npm run build
   
   # Sync with Capacitor
   npm run cap:sync
   
   # Build Android APK
   npm run cap:build:android
   ```

### Method 3: Manual Gradle Build

1. **Navigate to android folder**:
   ```bash
   cd android
   ```

2. **Build using Gradle wrapper**:
   ```bash
   # Windows
   .\gradlew assembleDebug
   
   # macOS/Linux
   ./gradlew assembleDebug
   ```

## 📁 APK Location

After successful build, find your APK at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

## 🔧 Troubleshooting

### "JAVA_HOME is not set" Error
- Install JDK 11 or higher
- Set `JAVA_HOME` environment variable
- Add `%JAVA_HOME%\bin` to your PATH

### "Android SDK not found" Error
- Install Android Studio or Android Command Line Tools
- Set `ANDROID_HOME` environment variable
- Add `%ANDROID_HOME%\platform-tools` to your PATH

### "Gradle build failed" Error
- Ensure you have a stable internet connection
- Try running `./gradlew clean` in the android folder
- Check if all dependencies are properly installed

## 📱 Testing the APK

1. **Install on Android device**:
   - Enable "Developer Options" and "USB Debugging"
   - Transfer APK to device and install
   - Or use `adb install app-debug.apk`

2. **Test in Android Emulator**:
   - Create an emulator in Android Studio
   - Drag and drop APK to install

## 🎯 Production Build

For a production-ready APK:

1. **Generate signed APK** in Android Studio:
   - `Build` → `Generate Signed Bundle / APK`
   - Create or use existing keystore
   - Choose "APK" and "release" build variant

2. **Or use command line**:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

## 📋 Available NPM Scripts

- `npm run cap:add:android` - Add Android platform
- `npm run cap:sync` - Sync web assets with native project
- `npm run cap:build:android` - Build Android APK
- `npm run cap:open:android` - Open Android project in Android Studio
- `npm run build:apk` - Complete build process (web + sync + android)

## 🌟 Features Included in APK

- ✅ Modern UI with premium design system
- ✅ Responsive layout optimized for mobile
- ✅ All React components and functionality
- ✅ Offline capabilities (where applicable)
- ✅ Native Android integration via Capacitor
- ✅ Splash screen configuration
- ✅ Keyboard and UI optimizations

---

**Need help?** Check the [Capacitor Documentation](https://capacitorjs.com/docs) or [Android Developer Guide](https://developer.android.com/guide).