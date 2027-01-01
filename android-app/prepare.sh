#!/usr/bin/env bash
# Builds the Android project from the web files: copies the app into www, creates the Capacitor project, adds icon, colours and back button.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf www android; mkdir www
cp ../index.html ../*.js ../icon-*.png www/; cp -r ../fonts ../vendor www/; rm -f www/sw.js; sed -i '/rel="manifest"/d' www/index.html
npx cap add android
cp -r res/. android/app/src/main/res/
rm -f android/app/src/main/res/drawable-v24/ic_launcher_foreground.xml android/app/src/main/res/drawable/ic_launcher_background.xml
cp MainActivity.java android/app/src/main/java/com/coachreda/cr1/MainActivity.java
sed -i 's/android:allowBackup="true"/android:allowBackup="false"/' android/app/src/main/AndroidManifest.xml
sed -i "s/versionCode 1$/versionCode ${VERSION_CODE:-1}/" android/app/build.gradle
# the barcode scanner needs the camera; phones without one can still install the app
sed -i 's#</manifest>#    <uses-permission android:name="android.permission.CAMERA" />\n    <uses-feature android:name="android.hardware.camera" android:required="false" />\n</manifest>#' android/app/src/main/AndroidManifest.xml
grep -q 'permission.CAMERA' android/app/src/main/AndroidManifest.xml
grep -q 'allowBackup="false"' android/app/src/main/AndroidManifest.xml
grep -q "versionCode ${VERSION_CODE:-1}$" android/app/build.gradle
