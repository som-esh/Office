FROM openjdk:17
ADD eureka-server.jar app.jar
ENTRYPOINT ["java", "-jar", "/app.jar"]

FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
CMD ["node", "index.js"]
