FROM node:22-alpine AS frontend-build
WORKDIR /workspace/src/main/frontend

COPY src/main/frontend/package*.json ./
RUN npm ci --no-audit --no-fund

COPY src/main/frontend/ ./
COPY src/main/resources/templates ../resources/templates
RUN mkdir -p ../resources/static && npm run build \
    && test -s ../resources/static/main.css

FROM eclipse-temurin:25-jdk-alpine AS build
WORKDIR /workspace

COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN chmod +x mvnw
RUN ./mvnw -B -q dependency:go-offline

COPY src/main/java src/main/java
COPY src/main/resources src/main/resources
COPY --from=frontend-build /workspace/src/main/resources/static/main.css src/main/resources/static/main.css

RUN ./mvnw -B clean package -DskipTests -Dskip.installnodenpm -Dskip.npm \
    && test -s target/classes/static/main.css \
    && test -s target/classes/static/custom.css

FROM eclipse-temurin:25-jre-alpine AS runtime
WORKDIR /app

RUN addgroup -S spring && adduser -S spring -G spring

COPY --from=build /workspace/target/*.jar /app/app.jar

USER spring:spring
EXPOSE 8090

ENTRYPOINT ["java","-XX:+UseContainerSupport","-XX:MaxRAMPercentage=75.0","-XX:InitialRAMPercentage=25.0","-XX:+UseG1GC","-XX:+UseStringDeduplication","-XX:+ExitOnOutOfMemoryError","-jar","/app/app.jar"]
