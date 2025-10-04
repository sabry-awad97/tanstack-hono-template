/**
 * Dependency Injection Container
 * Wires up all dependencies following Dependency Inversion Principle
 */

import { HealthController } from "../interfaces/controllers";

/**
 * Application container holding all dependencies
 */
export class Container {
  // Repositories

  // Services

  // Controllers
  public healthController = new HealthController();
}
