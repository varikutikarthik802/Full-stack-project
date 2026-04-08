@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF) under one
@REM or more contributor license agreements.  See the NOTICE file
@REM distributed with this work for additional information
@REM regarding copyright ownership.  The ASF licenses this file
@REM to you under the Apache License, Version 2.0 (the
@REM "License"); you may not use this file except in compliance
@REM with the License.  You may obtain a copy of the License at
@REM
@REM    http://www.apache.org/licenses/LICENSE-2.0
@REM
@REM Unless required by applicable law or agreed to in writing,
@REM software distributed under the License is distributed on an
@REM "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
@REM KIND, either express or implied.  See the License for the
@REM specific language governing permissions and limitations
@REM under the License.
@REM ----------------------------------------------------------------------------

@REM Begin all REM://
@echo off
@REM set title of command window
title %0
@REM enable extensions with /E:ON
setlocal enableextensions

set MAVEN_PROJECTBASEDIR=%~dp0
set MAVEN_WRAPPER_JAR="%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar"
set WRAPPER_URL="https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.3.2/maven-wrapper-3.3.2.jar"

if exist %MAVEN_WRAPPER_JAR% (
    echo Found %MAVEN_WRAPPER_JAR%
) else (
    echo Downloading Maven Wrapper...
    curl -s -L -o %MAVEN_WRAPPER_JAR% %WRAPPER_URL%
)

set MAVEN_OPTS=-Xmx512m

set WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain

"%JAVA_HOME%\bin\java.exe" %MAVEN_OPTS% -cp %MAVEN_WRAPPER_JAR% %WRAPPER_LAUNCHER% %* 2>NUL
if ERRORLEVEL 1 goto mvnwFallback
goto end

:mvnwFallback
@REM Fallback: Use the properties file to download Maven directly
set MAVEN_WRAPPER_PROPERTIES="%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.properties"

for /f "usebackq tokens=1,* delims==" %%a in (%MAVEN_WRAPPER_PROPERTIES%) do (
    if "%%a"=="distributionUrl" set DOWNLOAD_URL=%%b
)

set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.9
if not exist "%MAVEN_HOME%\bin\mvn.cmd" (
    echo Downloading Maven distribution...
    if not exist "%MAVEN_HOME%" mkdir "%MAVEN_HOME%"
    curl -s -L -o "%TEMP%\maven.zip" "%DOWNLOAD_URL%"
    tar -xf "%TEMP%\maven.zip" -C "%MAVEN_HOME%"
    del "%TEMP%\maven.zip"
    @REM Maven extracts into a subdirectory, move contents up
    for /d %%i in ("%MAVEN_HOME%\apache-maven-*") do (
        xcopy "%%i\*" "%MAVEN_HOME%\" /s /e /y >NUL
        rmdir "%%i" /s /q
    )
)

"%MAVEN_HOME%\bin\mvn.cmd" %*

:end
endlocal
