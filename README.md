# 🚀 TanStack Hono Template

A modern, production-ready fullstack template featuring **Clean Architecture** and **Domain-Driven Design** principles. Built with Hono framework for the backend and TanStack Query for state management on the frontend.

## ✨ Features

- 🏗️ **Clean Architecture** - Separation of concerns with domain, application, infrastructure, and interface layers
- 🔧 **Dependency Injection** - Loose coupling through interfaces and container-based DI
- 📦 **Modular Design** - Scalable structure ready for new features
- 🎯 **SOLID Principles** - Following best practices for maintainable code
- 🔥 **Hono Framework** - Ultrafast web framework for the backend
- 📊 **TanStack Query** - Powerful async state management for React
- ⚡ **Bun Runtime** - Fast all-in-one JavaScript runtime
- 🎨 **Modern UI** - Beautiful interface with Tailwind CSS
- 🔒 **Type Safety** - Full TypeScript support throughout

## 📁 Project Structure

```
/packages/
├── server/                  → Backend (Hono)
│   └── src/
│       ├── domain/          → Business entities & repository interfaces
│       ├── application/     → Business logic & use cases
│       ├── infrastructure/  → External implementations (DB, APIs)
│       ├── interfaces/      → HTTP layer (controllers, routes)
│       ├── shared/          → Common utilities & middleware
│       ├── config/          → Configuration & DI container
│       └── index.ts         → Main entry point
│
└── client/                  → Frontend (React + TanStack)
    └── src/
        ├── routes/          → Page components
        ├── hooks/           → TanStack Query hooks
        ├── lib/             → API client & utilities
        └── components/      → Reusable UI components
```

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.2.19 or higher

### Installation

```bash
# Install dependencies
bun install
```

### Development

```bash
# Run both client and server concurrently
bun run dev
```

This will start:
- **Server**: http://localhost:3000
- **Client**: http://localhost:5173

### Individual Commands

```bash
# Server only
cd packages/server
bun run dev

# Client only
cd packages/client
bun run dev
```

## 🛠️ Tech Stack

### Backend
- **[Hono](https://hono.dev)** - Ultrafast web framework
- **TypeScript** - Type safety
- **Bun** - Runtime and package manager

### Frontend
- **[React](https://react.dev)** - UI library
- **[TanStack Router](https://tanstack.com/router)** - Type-safe routing
- **[TanStack Query](https://tanstack.com/query)** - Async state management
- **[shadcn/ui](https://ui.shadcn.com)** - Re-usable components (New York style)
- **[Tailwind CSS](https://tailwindcss.com)** - Utility-first CSS
- **[Lucide Icons](https://lucide.dev)** - Beautiful icon library
- **[Vite](https://vitejs.dev)** - Build tool

## 📚 Architecture Principles

### Clean Architecture Layers

1. **Domain Layer** (`/domain`)
   - Core business entities
   - Repository interfaces
   - Business rules and validations

2. **Application Layer** (`/application`)
   - Use cases and business logic
   - Service orchestration
   - Application-specific rules

3. **Infrastructure Layer** (`/infrastructure`)
   - Repository implementations
   - External service integrations
   - Database access

4. **Interface Layer** (`/interfaces`)
   - HTTP controllers
   - Route definitions
   - Request/response handling

### Key Benefits

- ✅ **Testability** - Each layer can be tested independently
- ✅ **Maintainability** - Clear separation of concerns
- ✅ **Scalability** - Easy to add new features
- ✅ **Flexibility** - Swap implementations without affecting business logic

## 🔌 API Endpoints

### Root
- `GET /` - Welcome message with API info

### Health Check
- `GET /api/health` - Server health status

## 🎨 Frontend Features

- **Health Check Dashboard** - Real-time server monitoring
- **Auto-refresh** - Updates every 30 seconds
- **Error Handling** - Graceful error states
- **Loading States** - Professional loading indicators
- **Responsive Design** - Works on all devices

## 🧪 Adding New Features

The modular architecture makes it easy to add new features:

1. **Create Domain Entity** (`/domain/entities/YourEntity.ts`)
2. **Define Repository Interface** (`/domain/repositories/IYourRepository.ts`)
3. **Implement Repository** (`/infrastructure/repositories/YourRepository.ts`)
4. **Create Service** (`/application/services/YourService.ts`)
5. **Build Controller** (`/interfaces/controllers/YourController.ts`)
6. **Register Routes** (`/interfaces/routes/yourRoutes.ts`)
7. **Update Container** (`/config/container.ts`)
8. **Create Frontend Hook** (`/client/src/hooks/useYourFeature.ts`)

## 📝 Environment Variables

Create a `.env` file in `/packages/server`:

```env
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

## 🤝 Contributing

This is a template project. Feel free to fork and customize for your needs!

## 📄 License

MIT

## 🙏 Acknowledgments

Built with modern best practices and inspired by Clean Architecture principles.

---

**Made with ❤️ using Bun, Hono, and TanStack**
