# -----------------------------
# Etapa base
# -----------------------------
    FROM node:18-alpine

    # Establecer directorio de trabajo
    WORKDIR /app
    
    # Copiar archivos de dependencias primero (para aprovechar la cache)
    COPY package*.json ./
    
    # Instalar dependencias
    RUN npm install
    
    # Copiar el resto del proyecto
    COPY . .
    
    # Exponer el puerto 2020
    EXPOSE 2020
    
    # Establecer variables de entorno
    ENV NODE_ENV=development
    
    # Comando por defecto: correr Vite en puerto 2020
    CMD ["npm", "run", "dev", "--", "--port", "2020", "--host", "0.0.0.0"]
    