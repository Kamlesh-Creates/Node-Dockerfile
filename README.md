# Docker Node.js Application

A simple Node.js application containerized using Docker. The application serves a basic Express.js server that responds with a greeting message.

##requirements

- Make sure Docker is installed on your system.
- Install Node.js if you want to run the app locally.

- Docker
- Node.js (for local development)

## Project Structure

- `server.js` - Express.js server application
- `Dockerfile` - Docker container configuration
- `package.json` - Node.js project configuration

## Getting Started

1. Build the Docker image:
   ```bash
   docker build -t kamlesh-server-dockerfile .
   ```

2. Run the container:
   ```bash
   docker run -p 5000:5000 kamlesh-server-dockerfile
   ```

3. Access the application at:
   ```
   http://localhost:5000
   ```

## Features

- Express.js server running on port 5000
- Containerized using Docker
- Simple HTTP endpoint that returns a greeting message

## Author

Kamlesh Satpute

## License

ISC
